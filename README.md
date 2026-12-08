# dsh-appearance-kit

**外观主题套件 + 背景文字（时钟 / 一句话）** — Appearance theme kit + background text (clock / phrase) for DeepSeek Harness Web.

> ⚠️ **注意 / Note**：本插件由 AI（DeepSeek）撰写，起因是一位**闲出屁来**的人类让 AI 干的。  
> This plugin was written by an AI (DeepSeek) because a human with **far too much free time** asked it to.

---

## 🚀 一键部署 / One-click Deploy

- **Windows**：解压后，在本目录右键 `deploy.ps1` →「使用 PowerShell 运行」，脚本会自动把插件装进你的 DSH profile 并登记插件行，重启即生效。
- **Windows (EN)**: unzip, right-click `deploy.ps1` → "Run with PowerShell". It auto-installs the plugin into your DSH profile and registers the row; restart to take effect.
- 手动部署 / Manual deploy：见下方各语言说明（把 `dsh-appearance-kit/` 放进 `assets/plugins/` 并在 `cordis.patch.yml` 加行）。

---

## 简体中文

这是给 DeepSeek Harness Web（dsh web）的外观插件，永久挂载、可分享。包含：

- **6 套预设主题**：深蓝 / 浅蓝 / 樱花粉 / 土豪金 / 彩色动态 / 跟随系统（默认深蓝）。
- **自定义颜色**：13 个 UI 部分逐个调色。
- **背景文字**：时钟（24/12 小时、秒、日期、年、星期）或「一句话」（内容由你书写），二者互斥。

**部署**：把 `dsh-appearance-kit/` 目录放进你的 `assets/plugins/`，并在 profile 的 `cordis.patch.yml` 追加：

```yaml
- insert:
    - id: appearance-kit
      name: 'dsh-appearance-kit'
```

然后重启服务即可。

**作者**：AI（DeepSeek）。**起因**：一个人闲出屁来，让 AI 写了这堆东西。

---

## English

A permanent, shareable appearance plugin for DeepSeek Harness Web. Includes:

- **6 preset themes**: Deep Blue / Light Blue / Sakura Pink / Tuhao Gold / Rainbow (animated) / Follow System (default: Deep Blue).
- **Custom colors**: tune 13 UI parts individually.
- **Background text**: a clock (12/24h, seconds, date, year, weekday) or a user-written **phrase** — mutually exclusive.

**Deploy**: drop `dsh-appearance-kit/` into your `assets/plugins/`, append to your profile's `cordis.patch.yml`:

```yaml
- insert:
    - id: appearance-kit
      name: 'dsh-appearance-kit'
```

Restart the service.

**Author**: an AI (DeepSeek). **Why**: a human, bored out of their mind, told the AI to write it.

---

## 日本語

DeepSeek Harness Web 向けの常駐・共有可能な外観プラグイン。

- **6 つのプリセットテーマ**：ディープブルー / ライトブルー / 桜ピンク / ゴールド / レインボー（アニメーション）/ システム追従（既定はディープブルー）。
- **カスタムカラー**：13 箇所を個別に調整。
- **背景テキスト**：時計（12/24 時間、秒、日付、年、曜日）または自分で書いた「ひとこと」（排他的）。

**導入**：`dsh-appearance-kit/` を `assets/plugins/` に置き、プロファイルの `cordis.patch.yml` に上記の insert を追記して、サービスを再起動。

**作者**：AI（DeepSeek）。**経緯**：暇すぎる人間に頼まれて AI が書いた。

---

## 한국어

DeepSeek Harness Web용 상시·공유 가능한 외관 플러그인.

- **6개 프리셋 테마**: 딥블루 / 라이트블루 / 벚꽃핑크 / 골드 / 레인보우(애니메이션) / 시스템 따르기(기본: 딥블루).
- **사용자 지정 색상**: 13개 UI 부분을 개별 조정.
- **배경 텍스트**: 시계(12/24시간, 초, 날짜, 연도, 요일) 또는 직접 쓴 「한마디」(상호 배타적).

**배포**: `dsh-appearance-kit/` 폴더를 `assets/plugins/`에 넣고, 프로필의 `cordis.patch.yml`에 insert 행을 추가한 뒤 서비스를 재시작하세요.

**작성자**: AI(DeepSeek). **이유**: 심심해서 미친 인간이 AI에게 시킴.

---

## Español

Plugin de apariencia permanente y compartible para DeepSeek Harness Web.

- **6 temas predefinidos**: azul profundo / azul claro / rosa sakura / oro / arcoíris (animado) / seguir sistema (por defecto: azul profundo).
- **Colores personalizados**: ajusta 13 partes de la interfaz.
- **Texto de fondo**: un reloj (12/24 h, segundos, fecha, año, día de la semana) o una **frase** escrita por ti (mutuamente excluyentes).

**Despliegue**: copia `dsh-appearance-kit/` a `assets/plugins/`, añade el insert a `cordis.patch.yml` y reinicia.

**Autor**: una IA (DeepSeek). **Por qué**: un humano aburridísimo se lo pidió a la IA.

---

## Français

Plugin d'apparence permanent et partageable pour DeepSeek Harness Web.

- **6 thèmes prédéfinis** : bleu profond / bleu clair / rose sakura / or / arc-en-ciel (animé) / suivre le système (défaut : bleu profond).
- **Couleurs personnalisées** : réglez 13 parties de l'interface.
- **Texte de fond** : une horloge (12/24 h, secondes, date, année, jour) ou une **phrase** écrite par vous (mutuellement exclusifs).

**Déploiement** : placez `dsh-appearance-kit/` dans `assets/plugins/`, ajoutez l'insert à `cordis.patch.yml`, redémarrez.

**Auteur** : une IA (DeepSeek). **Pourquoi** : un humain mort d'ennui l'a demandé à l'IA.

---

## Deutsch

Dauerhaftes, teilbares Erscheinungsbild-Plugin für DeepSeek Harness Web.

- **6 voreingestellte Themes**: Tiefblau / Hellblau / Sakura-Rosa / Gold / Regenbogen (animiert) / System folgen (Standard: Tiefblau).
- **Eigene Farben**: 13 UI-Bereiche einzeln anpassbar.
- **Hintergrundtext**: eine Uhr (12/24 h, Sekunden, Datum, Jahr, Wochentag) oder ein selbst geschriebener **Satz** (schließen sich aus).

**Bereitstellung**: `dsh-appearance-kit/` nach `assets/plugins/` kopieren, insert in `cordis.patch.yml` ergänzen, neu starten.

**Autor**: eine KI (DeepSeek). **Warum**: ein gelangweilter Mensch hat die KI darum gebeten.

---

## Русский

Постоянный, переносимый плагин оформления для DeepSeek Harness Web.

- **6 предустановленных тем**: тёмно-синяя / голубая / сакура / золотая / радуга (анимированная) / по системе (по умолчанию: тёмно-синяя).
- **Свои цвета**: настройка 13 частей интерфейса.
- **Фоновый текст**: часы (12/24 ч, секунды, дата, год, день недели) или **фраза**, написанная вами (взаимоисключающие).

**Установка**: скопируйте `dsh-appearance-kit/` в `assets/plugins/`, добавьте insert в `cordis.patch.yml`, перезапустите.

**Автор**: ИИ (DeepSeek). **Причина**: человеку было очень скучно.

---

## Português

Plugin de aparência permanente e compartilhável para DeepSeek Harness Web.

- **6 temas predefinidos**: azul profundo / azul claro / rosa sakura / dourado / arco-íris (animado) / seguir sistema (padrão: azul profundo).
- **Cores personalizadas**: ajuste 13 partes da interface.
- **Texto de fundo**: um relógio (12/24 h, segundos, data, ano, dia da semana) ou uma **frase** escrita por você (mutuamente exclusivos).

**Implantação**: copie `dsh-appearance-kit/` para `assets/plugins/`, adicione o insert ao `cordis.patch.yml` e reinicie.

**Autor**: uma IA (DeepSeek). **Motivo**: um humano entediado pediu à IA.

---

## العربية

إضافة مظهر دائمة وقابلة للمشاركة لـ DeepSeek Harness Web.

- **6 سمات جاهزة**: أزرق داكن / أزرق فاتح / وردي ساكورا / ذهبي / قوس قزح (متحرك) / اتباع النظام (الافتراضي: أزرق داكن).
- **ألوان مخصصة**: ضبط 13 جزءًا من الواجهة.
- **نص الخلفية**: ساعة (12/24 ساعة، ثوانٍ، تاريخ، سنة، يوم الأسبوع) أو **عبارة** تكتبها أنت (متبادلة الاستبعاد).

**النشر**: انسخ `dsh-appearance-kit/` إلى `assets/plugins/`، وأضف insert إلى `cordis.patch.yml`، ثم أعد التشغيل.

**المؤلف**: ذكاء اصطناعي (DeepSeek). **السبب**: إنسان يشعر بملل شديد طلب ذلك من الذكاء الاصطناعي.
