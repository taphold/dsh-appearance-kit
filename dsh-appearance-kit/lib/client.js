window.__ModuleLoader__.load({
	id: "dsh-appearance-kit",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		const react = require("react");

		// ── theme palettes ──────────────────────────────────────────────────────
		const DARK_BLUE_TOKENS = {
			"--dsw-alias-bg-base": "#0a1120",
			"--dsw-alias-bg-layer-1": "#0e1a30",
			"--dsw-alias-bg-layer-2": "#14233c",
			"--dsw-alias-bg-overlay": "#182a48",
			"--dsw-alias-border-l1": "#1f3352",
			"--dsw-alias-border-l2": "#2f4570",
			"--dsw-alias-brand-primary": "#3d8bff",
			"--dsw-alias-label-primary": "#eaf1fc",
			"--dsw-alias-label-secondary": "#9db1d0",
			"--dsw-alias-state-error-primary": "#f87171",
			"--dsw-alias-state-success-primary": "#34d399",
			"--dsw-alias-state-warn-primary": "#fbbf24",
			"--dsw-specific-sidebar-fill": "#091223"
		};
		const LIGHT_BLUE_TOKENS = {
			"--dsw-alias-bg-base": "#edf3fb",
			"--dsw-alias-bg-layer-1": "#f8fbff",
			"--dsw-alias-bg-layer-2": "#e9f0f9",
			"--dsw-alias-bg-overlay": "#ffffff",
			"--dsw-alias-border-l1": "#d9e4f1",
			"--dsw-alias-border-l2": "#bfd0e6",
			"--dsw-alias-brand-primary": "#08bde9",
			"--dsw-alias-label-primary": "#16233c",
			"--dsw-alias-label-secondary": "#5b6c87",
			"--dsw-alias-state-error-primary": "#dc2626",
			"--dsw-alias-state-success-primary": "#16a34a",
			"--dsw-alias-state-warn-primary": "#b45309",
			"--dsw-specific-sidebar-fill": "#e1ebf7"
		};
		const SAKURA_TOKENS = {
			"--dsw-alias-bg-base": "#fdeef2",
			"--dsw-alias-bg-layer-1": "#fff7f9",
			"--dsw-alias-bg-layer-2": "#fae4ea",
			"--dsw-alias-bg-overlay": "#ffffff",
			"--dsw-alias-border-l1": "#f2d4dc",
			"--dsw-alias-border-l2": "#e7b7c4",
			"--dsw-alias-brand-primary": "#ec4899",
			"--dsw-alias-label-primary": "#3a2130",
			"--dsw-alias-label-secondary": "#7b5a6b",
			"--dsw-alias-state-error-primary": "#e11d48",
			"--dsw-alias-state-success-primary": "#16a34a",
			"--dsw-alias-state-warn-primary": "#d97706",
			"--dsw-specific-sidebar-fill": "#fbe6ec"
		};
		const GOLD_TOKENS = {
			"--dsw-alias-bg-base": "#120f0a",
			"--dsw-alias-bg-layer-1": "#1a150d",
			"--dsw-alias-bg-layer-2": "#231c11",
			"--dsw-alias-bg-overlay": "#2b2315",
			"--dsw-alias-border-l1": "#3d3420",
			"--dsw-alias-border-l2": "#7a6530",
			"--dsw-alias-brand-primary": "#d4af37",
			"--dsw-alias-label-primary": "#f5ead0",
			"--dsw-alias-label-secondary": "#b8a26a",
			"--dsw-alias-state-error-primary": "#e5484d",
			"--dsw-alias-state-success-primary": "#4cc38a",
			"--dsw-alias-state-warn-primary": "#f5c542",
			"--dsw-specific-sidebar-fill": "#0f0c07"
		};
		const RAINBOW_TOKENS = {
			"--dsw-alias-bg-base": "#0d0d13",
			"--dsw-alias-bg-layer-1": "#14141c",
			"--dsw-alias-bg-layer-2": "#1b1b26",
			"--dsw-alias-bg-overlay": "#22222e",
			"--dsw-alias-border-l1": "#2a2a38",
			"--dsw-alias-border-l2": "#ff4d6d",
			"--dsw-alias-brand-primary": "#ff4d6d",
			"--dsw-alias-label-primary": "#ffffff",
			"--dsw-alias-label-secondary": "#d9d9e3",
			"--dsw-alias-state-error-primary": "#ff5c5c",
			"--dsw-alias-state-success-primary": "#34d399",
			"--dsw-alias-state-warn-primary": "#fbbf24",
			"--dsw-specific-sidebar-fill": "#14141c"
		};

		// ── custom-color token metadata ─────────────────────────────────────────
		const TOKENS = [
			{ name: "--dsw-alias-bg-base", label: "基础背景", fallback: "#0a1120" },
			{ name: "--dsw-alias-bg-layer-1", label: "一级表面", fallback: "#0e1a30" },
			{ name: "--dsw-alias-bg-layer-2", label: "二级表面", fallback: "#14233c" },
			{ name: "--dsw-alias-bg-overlay", label: "浮层 / 弹窗", fallback: "#182a48" },
			{ name: "--dsw-alias-border-l1", label: "主边框", fallback: "#1f3352" },
			{ name: "--dsw-alias-border-l2", label: "强边框", fallback: "#2f4570" },
			{ name: "--dsw-alias-brand-primary", label: "主品牌色", fallback: "#3d8bff" },
			{ name: "--dsw-alias-label-primary", label: "主文字", fallback: "#eaf1fc" },
			{ name: "--dsw-alias-label-secondary", label: "次文字", fallback: "#9db1d0" },
			{ name: "--dsw-alias-state-error-primary", label: "错误色", fallback: "#f87171" },
			{ name: "--dsw-alias-state-success-primary", label: "成功色", fallback: "#34d399" },
			{ name: "--dsw-alias-state-warn-primary", label: "警告色", fallback: "#fbbf24" },
			{ name: "--dsw-specific-sidebar-fill", label: "侧边栏背景", fallback: "#091223" }
		];

		function toHex(css) {
			if (typeof css !== "string") return null;
			css = css.trim();
			if (/^#[0-9a-fA-F]{6}$/.test(css)) return css.toLowerCase();
			const m = css.match(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/);
			if (!m) return null;
			const c = (n) => Math.max(0, Math.min(255, Math.round(parseFloat(n)))).toString(16).padStart(2, "0");
			return "#" + c(m[1]) + c(m[2]) + c(m[3]);
		}

		const ANIMATED_TOKENS = [
			{ name: "--dsw-alias-bg-base", s: 65, l: 12 },
			{ name: "--dsw-alias-bg-layer-1", s: 60, l: 16 },
			{ name: "--dsw-alias-bg-layer-2", s: 55, l: 20 },
			{ name: "--dsw-alias-bg-overlay", s: 55, l: 24 },
			{ name: "--dsw-alias-border-l1", s: 50, l: 30 },
			{ name: "--dsw-alias-border-l2", s: 80, l: 55 },
			{ name: "--dsw-alias-brand-primary", s: 90, l: 60 },
			{ name: "--dsw-specific-sidebar-fill", s: 65, l: 10 }
		];

		const WEEKDAYS = ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"];

		const inject = ["theme", "slots"];

		function apply(ctx) {
			// ── register the preset themes ──────────────────────────────────────
			const disposeDark = ctx.theme.register({ id: "blue", colorScheme: "dark", tokens: DARK_BLUE_TOKENS });
			const disposeLight = ctx.theme.register({ id: "light-blue", colorScheme: "light", tokens: LIGHT_BLUE_TOKENS });
			const disposeSakura = ctx.theme.register({ id: "sakura-pink", colorScheme: "light", tokens: SAKURA_TOKENS });
			const disposeGold = ctx.theme.register({ id: "gold", colorScheme: "dark", tokens: GOLD_TOKENS });
			const disposeRainbow = ctx.theme.register({ id: "rainbow", colorScheme: "dark", tokens: RAINBOW_TOKENS });
			ctx.effect(() => () => {
				disposeDark();
				disposeLight();
				disposeSakura();
				disposeGold();
				disposeRainbow();
			}, "appearance-kit: unregister themes on stop");

			// Default appearance: deep blue.
			ctx.theme.setTheme("blue");

			// ── rainbow hue cycle (runs only while the rainbow theme is active) ──
			ctx.effect(() => {
				let hue = 0;
				let timer = null;
				const stop = () => { if (timer) { clearInterval(timer); timer = null; } };
				const start = () => {
					if (timer) return;
					timer = setInterval(() => {
						hue = (hue + 3) % 360;
						if (document && document.body) {
							const b = document.body.style;
							for (const t of ANIMATED_TOKENS) {
								b.setProperty(t.name, "hsl(" + hue + ", " + t.s + "%, " + t.l + "%)");
							}
						}
					}, 50);
				};
				const sync = () => { if (ctx.theme.getTheme().preference === "rainbow") start(); else stop(); };
				const off = ctx.on("theme/change", sync);
				sync();
				return () => {
					off();
					stop();
					if (document && document.body) {
						const b = document.body.style;
						for (const t of ANIMATED_TOKENS) b.removeProperty(t.name);
					}
				};
			}, "appearance-kit: rainbow hue cycle");

			// ── background display: clock or phrase (mutually exclusive) ─────────
			const bgState = {
				mode: "clock", // "clock" | "phrase" | "none"
				hour24: true,
				showSeconds: true,
				showDate: false,
				showYear: true,
				showWeekday: true,
				phrase: "你好，世界"
			};
			const bgListeners = new Set();

			function bumpBg() { for (const fn of bgListeners) fn(); }

			function formatClock(now) {
				let h = now.getHours();
				let suffix = "";
				if (!bgState.hour24) {
					suffix = h >= 12 ? " PM" : " AM";
					h = h % 12;
					if (h === 0) h = 12;
				}
				let t = String(h).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0");
				if (bgState.showSeconds) t += ":" + String(now.getSeconds()).padStart(2, "0");
				t += suffix;
				let date = "";
				if (bgState.showDate) {
					const md = String(now.getMonth() + 1).padStart(2, "0") + "-" + String(now.getDate()).padStart(2, "0");
					const parts = [];
					if (bgState.showWeekday) parts.push(WEEKDAYS[now.getDay()]);
					parts.push(bgState.showYear ? String(now.getFullYear()) + "-" + md : md);
					date = parts.join(" · ");
				}
				return { time: t, date: date };
			}

			function BgOverlay() {
				const [now, setNow] = react.useState(() => new Date());
				const [, setV] = react.useState(0);
				react.useEffect(() => {
					const id = setInterval(() => setNow(new Date()), 1000);
					const listener = () => setV((v) => v + 1);
					bgListeners.add(listener);
					return () => { clearInterval(id); bgListeners.delete(listener); };
				}, []);

				if (bgState.mode === "none") return null;

				const overlay = { position: "absolute", inset: 0, pointerEvents: "none", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "1vw", opacity: 0.62 };

				if (bgState.mode === "phrase") {
					const phrase = String(bgState.phrase || "").trim();
					if (phrase === "") return null;
					const phraseS = { fontFamily: "inherit", fontSize: "5vw", lineHeight: 1.4, color: "var(--dsw-alias-label-primary)", fontWeight: 700, opacity: 0.92, textAlign: "center", maxWidth: "80%", wordBreak: "break-word", letterSpacing: "0.02em" };
					return react.createElement("div", { style: overlay },
						react.createElement("div", { style: phraseS }, phrase)
					);
				}

				const { time, date } = formatClock(now);
				const timeS = { fontFamily: "ui-monospace,SFMono-Regular,Menlo,Consolas,monospace", fontSize: "14vw", lineHeight: 1, color: "var(--dsw-alias-label-primary)", fontWeight: 700, fontVariantNumeric: "tabular-nums", letterSpacing: "0.02em" };
				const dateS = { fontFamily: "ui-monospace,SFMono-Regular,Menlo,Consolas,monospace", fontSize: "4.5vw", lineHeight: 1, color: "var(--dsw-alias-label-primary)", fontWeight: 600, opacity: 0.92, fontVariantNumeric: "tabular-nums" };
				return react.createElement("div", { style: overlay },
					react.createElement("div", { style: timeS }, time),
					bgState.showDate ? react.createElement("div", { style: dateS }, date) : null
				);
			}

			// ── custom colors ────────────────────────────────────────────────────
			let customColors = null;
			let removeOverride = null;

			function ensureCustomColors() {
				if (customColors !== null) return customColors;
				const snapshot = {};
				for (const t of TOKENS) {
					let computed = "";
					try {
						if (typeof getComputedStyle === "function" && document && document.body) {
							computed = getComputedStyle(document.body).getPropertyValue(t.name);
						}
					} catch (e) {}
					snapshot[t.name] = toHex(computed) || t.fallback;
				}
				customColors = snapshot;
				return customColors;
			}

			function applyCustom() {
				const colors = ensureCustomColors();
				const overrides = {};
				for (const t of TOKENS) overrides[t.name] = { light: colors[t.name], dark: colors[t.name] };
				removeOverride = ctx.theme.overrideTokens("custom", overrides);
			}

			function resetCustom() {
				if (removeOverride) { removeOverride(); removeOverride = null; }
				customColors = null;
			}

			// ── theme switcher row (General settings) ─────────────────────────────
			const OPTIONS = [
				{ id: "blue", label: "深蓝" },
				{ id: "light-blue", label: "浅蓝" },
				{ id: "sakura-pink", label: "樱花粉" },
				{ id: "gold", label: "土豪金" },
				{ id: "rainbow", label: "彩色" },
				{ id: "system", label: "跟随系统" }
			];

			function BlueRow() {
				const [pref, setPref] = react.useState(() => ctx.theme.getTheme().preference);
				react.useEffect(() => ctx.on("theme/change", (snapshot) => setPref(snapshot.preference)), []);

				const row = { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 0", borderBottom: "1px solid var(--dsw-alias-border-l1)" };
				const title = { color: "var(--dsw-alias-label-primary)", fontSize: "14px", lineHeight: "22px" };
				const hint = { color: "var(--dsw-alias-label-secondary)", fontSize: "12px", lineHeight: "18px" };
				const group = { display: "flex", gap: "8px", flexWrap: "wrap", justifyContent: "flex-end" };

				return react.createElement("div", { style: row },
					react.createElement("div", { style: { display: "flex", flexDirection: "column", gap: "2px" } },
						react.createElement("div", { style: title }, "预设主题 · Themes"),
						react.createElement("div", { style: hint }, "深蓝 / 浅蓝 / 樱花粉 / 土豪金 / 彩色动态")
					),
					react.createElement("div", { style: group },
						OPTIONS.map((opt) => {
							const active = pref === opt.id;
							const btn = {
								font: "inherit", fontSize: "13px", lineHeight: "20px",
								color: active ? "#1a150d" : "var(--dsw-alias-label-primary)",
								cursor: "pointer",
								background: active ? "var(--dsw-alias-brand-primary)" : "transparent",
								border: "1px solid " + (active ? "var(--dsw-alias-brand-primary)" : "var(--dsw-alias-border-l2)"),
								borderRadius: "10px", padding: "6px 14px"
							};
							return react.createElement("button", {
								key: opt.id, type: "button", style: btn, "aria-pressed": active,
								onClick: () => ctx.theme.setTheme(opt.id)
							}, opt.label);
						})
					)
				);
			}

			// ── custom colors section ─────────────────────────────────────────────
			const ROW = { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", padding: "8px 0", borderBottom: "1px solid var(--dsw-alias-border-l1)" };
			const LABEL = { color: "var(--dsw-alias-label-primary)", fontSize: "13px", lineHeight: "20px", flex: 1 };
			const CONTROLS = { display: "flex", alignItems: "center", gap: "8px" };
			const SWATCH = { width: "38px", height: "28px", padding: 0, border: "1px solid var(--dsw-alias-border-l2)", borderRadius: "6px", background: "transparent", cursor: "pointer" };
			const HEX_INPUT = { font: "inherit", fontSize: "12px", lineHeight: "18px", color: "var(--dsw-alias-label-primary)", background: "var(--dsw-alias-bg-layer-2)", border: "1px solid var(--dsw-alias-border-l2)", borderRadius: "6px", padding: "4px 8px", width: "88px" };

			function ColorRow(props) {
				const hex = props.hex;
				const [draft, setDraft] = react.useState(hex);
				react.useEffect(() => { setDraft(hex); }, [hex]);

				const commit = (raw) => {
					const v = String(raw).trim();
					const m = v.match(/^#?([0-9a-fA-F]{6})$/);
					if (m) props.onChange("#" + m[1].toLowerCase());
					else setDraft(hex);
				};

				return react.createElement("div", { style: ROW },
					react.createElement("div", { style: LABEL }, props.label),
					react.createElement("div", { style: CONTROLS },
						react.createElement("input", { type: "color", value: hex, style: SWATCH, onChange: (e) => props.onChange(e.target.value) }),
						react.createElement("input", {
							type: "text", value: draft, style: HEX_INPUT, spellCheck: false,
							onChange: (e) => setDraft(e.target.value),
							onBlur: (e) => commit(e.target.value),
							onKeyDown: (e) => { if (e.key === "Enter") commit(e.target.value); }
						})
					)
				);
			}

			function CustomColorsSection() {
				const [colors, setColors] = react.useState(() => ({ ...ensureCustomColors() }));

				const setColor = (name, hex) => {
					ensureCustomColors()[name] = hex;
					setColors({ ...ensureCustomColors() });
					applyCustom();
				};

				const reset = () => {
					resetCustom();
					setColors({ ...ensureCustomColors() });
				};

				const container = { display: "flex", flexDirection: "column", gap: "2px" };
				const header = { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "6px" };
				const title = { color: "var(--dsw-alias-label-primary)", fontSize: "14px", lineHeight: "22px" };
				const resetBtn = { font: "inherit", fontSize: "12px", lineHeight: "18px", color: "var(--dsw-alias-label-secondary)", cursor: "pointer", background: "transparent", border: "1px solid var(--dsw-alias-border-l2)", borderRadius: "8px", padding: "4px 10px" };

				return react.createElement("div", { style: container },
					react.createElement("div", { style: header },
						react.createElement("div", { style: title }, "自定义每个部分的颜色"),
						react.createElement("button", { type: "button", style: resetBtn, onClick: reset }, "重置全部")
					),
					TOKENS.map((t) => react.createElement(ColorRow, {
						key: t.name,
						label: t.label,
						hex: colors[t.name] || t.fallback,
						onChange: (hex) => setColor(t.name, hex)
					}))
				);
			}

			// ── background (clock / phrase) settings section ─────────────────────
			function ToggleRow(props) {
				const row = { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid var(--dsw-alias-border-l1)" };
				const label = { color: props.disabled ? "var(--dsw-alias-label-secondary)" : "var(--dsw-alias-label-primary)", fontSize: "13px", lineHeight: "20px", opacity: props.disabled ? 0.6 : 1 };
				return react.createElement("div", { style: row },
					react.createElement("div", { style: label }, props.label),
					react.createElement("input", { type: "checkbox", checked: props.checked, disabled: props.disabled, onChange: (e) => props.onChange(e.target.checked) })
				);
			}

			function BgSection() {
				const [s, setS] = react.useState(() => ({ ...bgState }));
				const upd = (patch) => { Object.assign(bgState, patch); setS({ ...bgState }); bumpBg(); };

				const container = { display: "flex", flexDirection: "column" };
				const header = { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "6px" };
				const title = { color: "var(--dsw-alias-label-primary)", fontSize: "14px", lineHeight: "22px" };
				const hint = { color: "var(--dsw-alias-label-secondary)", fontSize: "12px", lineHeight: "18px" };
				const seg = { display: "flex", gap: "8px" };
				const segBtn = (active) => ({ font: "inherit", fontSize: "13px", lineHeight: "20px", color: active ? "#1a150d" : "var(--dsw-alias-label-primary)", cursor: "pointer", background: active ? "var(--dsw-alias-brand-primary)" : "transparent", border: "1px solid " + (active ? "var(--dsw-alias-brand-primary)" : "var(--dsw-alias-border-l2)"), borderRadius: "10px", padding: "6px 14px" });
				const field = { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid var(--dsw-alias-border-l1)" };
				const fieldLabel = { color: "var(--dsw-alias-label-primary)", fontSize: "13px", lineHeight: "20px" };
				const textInput = { font: "inherit", fontSize: "13px", lineHeight: "20px", color: "var(--dsw-alias-label-primary)", background: "var(--dsw-alias-bg-layer-2)", border: "1px solid var(--dsw-alias-border-l2)", borderRadius: "8px", padding: "6px 10px", width: "60%", minWidth: "160px" };

				const MODES = [
					{ id: "clock", label: "时钟" },
					{ id: "phrase", label: "一句话" },
					{ id: "none", label: "关闭" }
				];

				return react.createElement("div", { style: container },
					react.createElement("div", { style: header },
						react.createElement("div", { style: { display: "flex", flexDirection: "column", gap: "2px" } },
							react.createElement("div", { style: title }, "背景 · Background"),
							react.createElement("div", { style: hint }, "显示时钟或一句话（二者互斥）")
						)
					),
					react.createElement("div", { style: field },
						react.createElement("div", { style: fieldLabel }, "显示内容"),
						react.createElement("div", { style: seg },
							MODES.map((m) => react.createElement("button", {
								key: m.id, type: "button", style: segBtn(s.mode === m.id), "aria-pressed": s.mode === m.id,
								onClick: () => upd({ mode: m.id })
							}, m.label))
						)
					),
					s.mode === "phrase" ? react.createElement("div", { style: field },
						react.createElement("div", { style: fieldLabel }, "一句话内容"),
						react.createElement("input", {
							type: "text", value: s.phrase, style: textInput, placeholder: "写下要显示的一句话",
							onChange: (e) => upd({ phrase: e.target.value })
						})
					) : null,
					s.mode === "clock" ? react.createElement(react.Fragment, null,
						react.createElement("div", { style: field },
							react.createElement("div", { style: fieldLabel }, "时间制式"),
							react.createElement("div", { style: seg },
								react.createElement("button", { type: "button", style: segBtn(s.hour24), onClick: () => upd({ hour24: true }) }, "24 小时"),
								react.createElement("button", { type: "button", style: segBtn(!s.hour24), onClick: () => upd({ hour24: false }) }, "12 小时")
							)
						),
						react.createElement(ToggleRow, { label: "显示秒", checked: s.showSeconds, onChange: (v) => upd({ showSeconds: v }) }),
						react.createElement(ToggleRow, { label: "显示日期", checked: s.showDate, onChange: (v) => upd({ showDate: v }) }),
						react.createElement(ToggleRow, { label: "显示年份", checked: s.showYear, disabled: !s.showDate, onChange: (v) => upd({ showYear: v }) }),
						react.createElement(ToggleRow, { label: "显示星期", checked: s.showWeekday, disabled: !s.showDate, onChange: (v) => upd({ showWeekday: v }) })
					) : null
				);
			}

			// ── slot registrations ───────────────────────────────────────────────
			ctx.slots.inject("settings.general.item", () => ctx.slots.register(
				{ name: "settings.general.item", id: "appearance-themes", order: 11, label: "预设主题" },
				BlueRow
			));

			ctx.slots.inject("settings.section", () => ctx.slots.register(
				{ name: "settings.section", id: "appearance-colors", order: 5, label: "自定义颜色" },
				CustomColorsSection
			));

			ctx.slots.inject("settings.section", () => ctx.slots.register(
				{ name: "settings.section", id: "appearance-background", order: 6, label: "背景" },
				BgSection
			));

			ctx.slots.inject("shell.overlay", () => ctx.slots.register(
				{ name: "shell.overlay", id: "appearance-bg-overlay", order: 0, label: "背景" },
				BgOverlay
			));
		}

		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});
