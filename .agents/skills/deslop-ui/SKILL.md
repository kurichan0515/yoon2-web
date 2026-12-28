---
name: deslop-ui
description: yoon2-web の UI から「AIっぽさ」を取り除く。ページ、コンポーネント、CSS、UI文言の作成・改修・レビュー時や、「deslopして」「AIっぽさを消して」と言われたときに使う。
---

# Deslop UI（yoon² 版）

出典: https://github.com/gwevans/skills の deslop-ui（MIT、`LICENSE.txt`）。後半の英語ルールは原文のまま。「yoon² の優先ルール」はこのリポジトリ用の追記で、食い違うときはこちらが勝つ。

## yoon² の優先ルール

### 前提

- これは管理画面ではなく、来店予約につなげるサロンのサイト。余計なものは削るが、質感と落ち着きは残す。
- 依頼された範囲だけを直す。範囲外の違反は直さず、一覧にして報告する。
- 配色・書体は `src/App.css` の `:root` にある、そのブランチの実際の変数に合わせる。勝手に新しい色や書体を足さない。
- `docs/design/design-system.md` の青・緑・オレンジの配色は、公開ページの現行の見た目と違う。公開ページには使わない。
- デザインリニューアル（東洋医学×和モダン、グレー・焦げ茶・深緑、Noto Serif JP / Noto Sans JP）の作業中は、その方針を優先する。

### 残してよいもの

- 雰囲気を伝える写真、余白、明朝体、控えめな和の装飾。ただし1セクションに主役は1つ。
- 写真の上の文字を読みやすくするためのグラデーション。飾りだけのグラデーションは足さない。
- 情緒のあるキャッチコピー。ただし何の店で何を受けられるかが同じ画面で分かること。
- 既存の英字ラベル（`.section-label`）。依頼なしに消さない。新しくは増やさない。
- LINE予約とHot Pepper予約のCTAの繰り返しと、予約バー。予約の計測処理は消さない。

### セクションの区切り

- カード枠で囲まず、余白と細線で区切る（オーナー指定）。
- 細線は最小限にし、枠の中に枠を作らない。

### 文言

- 施術の説明に「マッサージ」と書かない。
- 「和漢オイルリンパ」ではなく「オイルリンパ」と書く。
- 料金、所要時間、定休日、新規価格などの条件は、短くするために削らない。値の正は Hot Pepper Beauty。推測で書き換えない。
- 口コミ、実績数、効果の数字を作らない。
- 注意事項や受けられない条件はツールチップに隠さず、本文に出す。スマホではホバーできない。

### 対象外のページ

- `public/old-echo/` と「冥冥」のページは、独自の世界観を持つ別作品。暗い色、発光、詩的な文、英字見出しなどの表現には、このスキルの見た目と文言のルールを当てない。
- そこで確認するのは、文字の読みやすさ、スマホ幅での崩れ、表示のガタつき、リンクの押しやすさだけ。

### 確認

- スマホ幅（375px）を先に見て、次にPC幅を見る。
- 確認は `npm run dev`（port 4000）で行う。
- UIを消したら、使われなくなったCSSとコンポーネントも消す。ほかのページで使っていないことを先に検索する。

---

# 原文ルール

Apply these rules to every UI you build or change. To clean up an existing screen, check it against each section, fix each violation, then delete more.

If the project's own design rules conflict with these, follow the project.

## Text

- Delete any text the user doesn't need in order to act. Don't over-explain, especially with sublabels.
- Use words customers understand, with one term per concept on every surface. Don't leak codebase details or tech jargon into the UI unless the tech jargon is important to the product.
- Put helpful but secondary explanations in tooltips, not directly on the page as sublabels or walls of text.
- Show each fact once per page.
- HTML inputs only need 1 label. Don't add a sublabel except when displaying an error.
- Write plain, literal copy. No slogans, cute headings, or "X, not Y" phrasing.
- Buttons name the exact action ("Create X", not "Submit").
- No eyebrow labels, zero-padded numbering ("01", "02"), or all caps.
- Never join words with separator characters (`word · word`, `a | b`). Use a layout that fits the content.
- Don't use decorative or unusual characters such as `¶` or `§` in headings or lists.
- Don't invent placeholder metrics or stats such as "6,545+ happy customers" or "7x faster". Show real data or the actual product UI.

## Less UI

- Be as minimal as reasonably possible. A page shouldn't feel busy or overwhelm the user.
- Delete low-value data: unnecessary counts or timestamps, KPI tiles, and share bars, unless the user can act on them.
- Use the fewest borders possible, and never nest them.
- Never use a colored left border as an accent.
- Use a badge only for an exception the user must notice, never for the default case or plain metadata.
- Use color only for meaning. Build hierarchy with type size and weight first.
- No glows, gradients, pulsing dots, or decorative icons.
- Never use sparkle icons (such as `IconSparkles`). Pick an icon that matches the meaning.
- Don't use emojis (such as 💸, 🔥, or ⚙️) as UI or navigation icons. Use a consistent icon set.
- Hide a section that doesn't apply. Show an empty state with a CTA only when the user can add the missing data. If the empty state is valuable to nudge users to use a feature or upsell, it's fine to leave it.
- An empty state says what the user will get from the feature.
- Upsell, cross-sell, and promotional UI is an exception: it can use color, repeat a CTA, and show before the user can act on it. Don't hide locked features.

## Layout

- Use the proximity principle in all designs: related items sit close together, and larger gaps between groups give the page visual breaks.
- Put each control next to the thing it changes.
- Keep the main content above the fold on a 14-inch laptop, and check narrow widths.
- Give each view one dominant element.
- Use the project's shared page container if it has one. Inside it, use the available width before wrapping or truncating, and don't add extra max widths to text. Short forms and standalone cards may cap their width.
- Put padding on the parent instead of on each child.
- Pick one alignment per section.
- Align items exactly, and give sibling controls the same size.
- Hide or style default OS scrollbars on inner lists and containers.
- No layout shift: reserve space for loading, hover, and selected states, and never change font weight on selection.

## Behavior

- Make the full row clickable, with a cue that is visible before hover.
- Show a summary first, and cap long lists with "Show more".
- Use one skeleton that matches the final layout. Never chain skeletons or flash an empty state while loading.
- Use one filled primary button per view.
- Never nest modals. Find or propose a different mechanism.
- Keep tabs and filters in the URL so views are shareable and survive a refresh.

## Consistency

- Reuse the existing component, and apply each change to all sibling pages.
- Keep pages simple but not bland, with one strong visual anchor.
- Show logos instead of words whenever possible for brands, dependencies, and integrations.
- Use monospace only for literal machine text (code, commands, IDs). Dropdown and menu options use the body font.
- Draw charts with straight lines and square marks. Always show isolated points.

## Process

- For a large redesign, draw about 3 structurally different options in a design tool (Paper, Figma, Subframe) if one is available, then wait for a choice before coding.
- If there are any helpful design MCPs installed, then use those to do product research.
- Critique your own screen, then delete more, before showing it.
- When removing UI, clean up any obsolete plumbing and zombie code.
