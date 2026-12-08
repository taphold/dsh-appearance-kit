# VERSIONS — 完整版本与工程文件清单 / Full version & engineering-file history

本项目的演进分两个阶段：
1. **动态插件迭代**（pkg-1 … pkg-16）—— 在运行时会话内用 `cordis_define`/`cordis_run` 逐步试出来的 16 个不可变包（每个包都对应一份 `client` 半边源码，工程文件为当时的 `code.client`）。
2. **永久 bundle**（`dsh-appearance-kit`）—— 固化成 `assets/plugins/` 下的可分享插件包。

> 每一「版」的工程文件 = 那个版本的 client 端代码（`lib/client.js` 或当时的 `code.client`）。
> 因动态包不落盘、重启即失，pkg-1…16 的源码已合并进最终 `dsh-appearance-kit/lib/client.js`，此处记录其完整演进。

---

## 阶段一：动态插件迭代（pkg-1 … pkg-16）

| 版本 | 名称/主题 | 工程内容（相对上一版新增/改动） |
|---|---|---|
| pkg-1 | 蓝色外观 | 首次创建：注册「深蓝」主题 `blue`（colorScheme dark，13 个 token），默认应用。 |
| pkg-2 | 深蓝+浅蓝 | 新增「浅蓝」`light-blue`；**引入 bug**：`ctx.effect` 内误写成立即调用注销器，导致主题被立刻注销。 |
| pkg-3 | 深蓝+浅蓝（修复） | 修复 pkg-2 的 `ctx.effect(() => () => {...})` 写法。 |
| pkg-4 | 浅蓝改色 | 浅蓝主品牌色由 `#1b6fe0` 调成 `#08bde9`。 |
| pkg-5 | +自定义颜色 | 新增「自定义颜色」设置页：13 个 token 逐个调色，用 `overrideTokens` 实时覆盖。 |
| pkg-6 | +樱花粉 | 新增「樱花粉」`sakura-pink`（浅色系，`#ec4899`）。 |
| pkg-7 | +彩色动态 | 新增「彩色」`rainbow`（暗底，品牌/边框/侧边栏随色环循环）。 |
| pkg-8 | +土豪金 | 新增「土豪金」`gold`（黑金配色，`#d4af37`）。 |
| pkg-9 | 彩色全变色 | 彩色模式改为「除文字外全部变色」，文字固定白色，语义色保持。 |
| pkg-10 | 彩色更顺滑 | 色相步长 `+8°→+3°`、刷新 `120ms→50ms`，颜色更多更顺滑。 |
| pkg-11 | +时钟 | 新增纯数字时钟（基础背景层、无边框、不可点击），含 12/24 小时、秒、日期、年、星期开关。 |
| pkg-12 | 时钟加粗加大更白 | 时钟 `11vw→14vw`、加 `font-weight:700`、颜色改为 `label-primary`。 |
| pkg-13 | 修复时钟遮挡 | 让会话/详情根背景透明，使时钟从基础背景透出（首版挂载轮询）。 |
| pkg-14 | 显式正 z-index | 改为时钟 `z-index:1`、三列 `z-index:2` 的显式层叠。 |
| pkg-15 | shell.overlay 渲染 | 时钟改用 `shell.overlay` 槽位（React 组件）；**引入 bug**：用了动态环境不可用的 `setInterval`，槽位崩溃。 |
| pkg-16 | ctx.interval 修复 | 把 `setInterval` 换回 `ctx.interval`（timer 服务），时钟稳定显示。 |

---

## 阶段二：永久 bundle（dsh-appearance-kit）

| 版本 | 工程文件 | 说明 |
|---|---|---|
| v1.0.0 | `package.json`、`cordis.patch.yml`、`lib/index.js`、`lib/client.js` | 将 pkg-16 全部能力固化为常驻插件包（主题 6 套 + 自定义颜色 + 背景时钟），默认深蓝 + 时钟开启；并新增「背景文字：一句话」模式（时钟/一句话/关闭 三选一，互斥，内容可自定义）。 |

### v1.0.0 工程文件清单

```
dsh-appearance-kit/
├── package.json          # 包元数据 + dsh.client.inject + dsh.bundle.patch
├── cordis.patch.yml      # 插入插件行（id=appearance-kit）
└── lib/
    ├── index.js          # host 入口（空 apply）
    └── client.js         # 客户端插件：主题 + 自定义颜色 + 背景文字（时钟/一句话）
```
