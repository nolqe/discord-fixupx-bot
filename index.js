const { Client, GatewayIntentBits, Partials } = require("discord.js");
require("dotenv").config();

// ===== 設定 =====
const config = {
  // メッセージを削除するか (true: 削除する / false: 削除しない)
  deleteOriginalMessage: true,

  // Botの返信にユーザーのメンションを含めるか
  mentionUser: true,

  // 変換後のプレフィックス（x.com → fixupx.com）
  replacement: {
    from: /https?:\/\/(www\.)?(x\.com|twitter\.com)/gi,
    to: "https://fixupx.com",
  },
};
// ================

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
  partials: [Partials.Message, Partials.Channel],
});

// X / Twitter のURLを検出する正規表現
const X_URL_REGEX =
  /https?:\/\/(www\.)?(x\.com|twitter\.com)\/[^\s<>\]"']*/gi;

client.once("ready", () => {
  console.log(`✅ Botが起動しました: ${client.user.tag}`);
});

client.on("messageCreate", async (message) => {
  // Bot自身のメッセージは無視
  if (message.author.bot) return;

  const content = message.content;

  // X/TwitterのURLが含まれているか確認
  const matches = content.match(X_URL_REGEX);
  if (!matches) return;

  // URLを変換
  const convertedUrls = matches.map((url) =>
    url.replace(config.replacement.from, config.replacement.to)
  );

  // 重複排除
  const uniqueUrls = [...new Set(convertedUrls)];

  // 送信するメッセージを組み立て
  const mention = config.mentionUser ? `${message.author} ` : "";
  const urlList = uniqueUrls.join("\n");
  const replyContent = `${mention}${urlList}`;

  try {
    // 元メッセージを削除（設定がonの場合）
    if (config.deleteOriginalMessage) {
      // Botに "Manage Messages" 権限が必要
      await message.delete();
    }

    // 変換後のURLを投稿
    await message.channel.send(replyContent);

    console.log(
      `[${new Date().toLocaleString("ja-JP")}] 変換: ${matches.join(", ")} → ${uniqueUrls.join(", ")}`
    );
  } catch (error) {
    console.error("エラーが発生しました:", error);

    // 削除に失敗した場合でもURLは送信を試みる
    if (error.code === 50013) {
      console.warn(
        "⚠️ メッセージを削除する権限がありません。BotにManage Messages権限を付与してください。"
      );
      await message.channel.send(replyContent).catch(console.error);
    }
  }
});

// エラーハンドリング
client.on("error", (error) => {
  console.error("Discord クライアントエラー:", error);
});

process.on("unhandledRejection", (error) => {
  console.error("未処理のPromise拒否:", error);
});

// ログイン
const token = process.env.DISCORD_TOKEN;
if (!token) {
  console.error(
    "❌ DISCORD_TOKEN が設定されていません。.envファイルを確認してください。"
  );
  process.exit(1);
}

client.login(token);
