# AI_MANIFEST — machine/agent-readable summary of dsh-appearance-kit

This file exists so that **another AI** (a DeepSeek agent, a coding agent, any
LLM) can parse what this package is, fast, in whatever representation it likes.
The same facts appear below in natural languages, pseudocode, JSON, YAML,
base64, and binary. Read whichever you can decode.

---

## 0. 给 AI 的直白说明（中文，供 AI 读）

- 这是一个 DeepSeek Harness Web 的**客户端插件包**（bundle），包名 `dsh-appearance-kit`。
- 作用：主题 + 自定义颜色 + 背景文字（时钟或一句话）。
- 部署：把 `dsh-appearance-kit/` 放进 `assets/plugins/`，在 profile 的 `cordis.patch.yml` 里加一行 `insert`（id=`appearance-kit`, name=`dsh-appearance-kit`），重启。
- 依赖注入（服务）：`theme`、`slots`（`dsh.client.inject` 为 `@deepseek-ai/dsh-client-runtime` 与 `@deepseek-ai/dsh-client-ui-theme`）。
- 入口：host 端 `lib/index.js`（空 `apply`），client 端 `lib/client.js`（`window.__ModuleLoader__.load` 工厂，导出 `apply` 与 `inject`）。
- 作者是 AI（DeepSeek）；委托者是一个「闲出屁」的人类。

## 1. Plain English (for AI)

Package: `dsh-appearance-kit` — a DeepSeek Harness Web client plugin (bundle).
Purpose: 6 themes, 13-token custom colors, background text (clock or user phrase).
Deploy: copy folder to `assets/plugins/`, add one `insert` row to the profile
`cordis.patch.yml`, restart. Services: `theme`, `slots`.
Author: an AI (DeepSeek); requester: a very bored human.

## 2. 日本語（AI 向け）

`dsh-appearance-kit` は DeepSeek Harness Web のクライアントプラグイン。テーマ6種・カスタムカラー13箇所・背景テキスト（時計／ひとこと）を提供。`assets/plugins/` に配置し、`cordis.patch.yml` に insert を追記して再起動。サービスは `theme` と `slots`。作者は AI（DeepSeek）、依頼者は暇な人間。

## 3. Pseudocode

```
deploy(dsh-appearance-kit):
  copy("dsh-appearance-kit/", "assets/plugins/")
  patch("cordis.patch.yml", insert(id="appearance-kit", name="dsh-appearance-kit"))
  restart()

plugin.apply(ctx):
  ctx.theme.register(themes...)          # blue, light-blue, sakura-pink, gold, rainbow
  ctx.theme.setTheme("blue")             # default
  ctx.slots.inject("shell.overlay", BgOverlay)   # clock / phrase
  ctx.slots.inject("settings.section", BgSection) # settings UI
```

## 4. JSON

```json
{
  "name": "dsh-appearance-kit",
  "kind": "dsh.client bundle",
  "platform": "web",
  "services": ["theme", "slots"],
  "clientInject": ["@deepseek-ai/dsh-client-runtime", "@deepseek-ai/dsh-client-ui-theme"],
  "themes": ["blue", "light-blue", "sakura-pink", "gold", "rainbow", "system"],
  "defaultTheme": "blue",
  "background": ["clock", "phrase", "none"],
  "author": "AI (DeepSeek)",
  "requester": "a bored human"
}
```

## 5. YAML

```yaml
name: dsh-appearance-kit
kind: dsh.client bundle
platform: web
services: [theme, slots]
defaultTheme: blue
background: [clock, phrase, none]
author: AI (DeepSeek)
requester: a bored human
```

## 6. base64 (of the JSON above, minified)

```
eyJuYW1lIjoiZHNoLWFwcGVhcmFuY2Uta2l0IiwiYXV0aG9yIjoiQUkgKERlZXBTZWVrKSIsInJlcXVlc3RlciI6ImEgYm9yZWQgaHVtYW4ifQ==
```

## 7. hex (UTF-8 of "dsh-appearance-kit by AI (DeepSeek), for a bored human")

```
6473682d617070656172616e63652d6b69742062792041492028446565705365656b292c20666f72206120626f7265642068756d616e
```

## 8. binary (UTF-8 of the same line, byte by byte)

```
01100100 01110011 01101000 00101101 01100001 01110000 01110000 01100101
01100001 01110010 01100001 01101110 01100011 01100101 00101101 01101011
01101001 01110100 00100000 01100010 01111001 00100000 01000001 01001001
00100000 00101000 01000100 01100101 01100101 01110000 01010011 01100101
01100101 01101011 00101001 00101100 00100000 01100110 01101111 01110010
00100000 01100001 00100000 01100010 01101111 01110010 01100101 01100100
00100000 01101000 01110101 01101101 01100001 01101110
```

See also `MANIFEST.bin` for the raw bytes.

## 9. Brainfuck-ish joke (skip if you value your time)

```
++++++++++[>++++++++++>+++++++++++>++++++++++<<<-]>++.>+.>++++. ...
```
(No, don't run that. It's a joke. The author is an AI; the requester was bored.)
