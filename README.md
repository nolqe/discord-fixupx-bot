# 🔗 Discord FixUpX Bot

X（旧Twitter）のリンクを自動的に [FixUpX](https://fixupx.com) に変換するDiscord Botです。

## セットアップ

### 1. 依存関係のインストール

```bash
npm install
```

### 2. Discord Developer Portal でBotを作成

1. https://discord.com/developers/applications にアクセス
2. **New Application** → アプリ名を入力
3. 左メニューの **Bot** → **Add Bot**
4. **Token** の **Reset Token** → トークンをコピー
5. **Privileged Gateway Intents** で以下をONにする:
   - ✅ `MESSAGE CONTENT INTENT`

### 3. .env ファイルを作成

```bash
cp .env.example .env
```

`.env` を開いてトークンを貼り付ける:

```
DISCORD_TOKEN=あなたのトークン
```

### 4. BotをサーバーへInvite

Developer Portal の **OAuth2 → URL Generator** で:

**Scopes**: `bot`  
**Bot Permissions**:
- ✅ Read Messages / View Channels
- ✅ Send Messages
- ✅ Manage Messages（元メッセージの削除に必要）

生成されたURLをブラウザで開いてサーバーに追加。

### 5. 起動

```bash
npm start
```

---

## 設定 (index.js 上部の `config`)

| 設定項目 | デフォルト | 説明 |
|---|---|---|
| `deleteOriginalMessage` | `true` | 元メッセージを削除するか |
| `mentionUser` | `true` | 変換後にユーザーをメンションするか |

---

## 動作例

**ユーザーが投稿:**
```
見てこれ https://x.com/user/status/123456
```

**Botが返信（元メッセージは削除）:**
```
@ユーザー https://fixupx.com/user/status/123456
```

---

## 注意事項

- Botに **Manage Messages** 権限がないと削除できません（`deleteOriginalMessage: false` にすれば権限不要）
- `MESSAGE CONTENT INTENT` をONにしないとメッセージ内容を読めません
