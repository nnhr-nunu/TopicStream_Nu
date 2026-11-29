# AI エージェント向けガイド（TopicStream）

Cursor / Claude Code で開発するときの最短導線。全文読み込みを避け、触るファイルだけ開く。

## 最初に読む（タスク別）

| やること | 入口 |
| -------- | ---- |
| マンダラート（3×3）の生成・展開ロジック | [`mandala.ts`](./src/lib/mandala.ts) → [`mandala-ids.ts`](./src/lib/mandala-ids.ts) |
| ボード（トピック盤面）の状態操作 | [`board-ops.ts`](./src/lib/board-ops.ts) + [`board-store.ts`](./src/lib/board-store.ts) → 操作の入口は [`use-board-controller.ts`](./src/hooks/use-board-controller.ts)（戻す/進む・NOW・文）。広げる [`use-board-expand.ts`](./src/hooks/use-board-expand.ts) / 作り直し [`use-board-regenerate.ts`](./src/hooks/use-board-regenerate.ts) / ボードの一覧・読み込み [`use-board-library.ts`](./src/hooks/use-board-library.ts) / いっしょに見るリンク [`use-watch-share.ts`](./src/hooks/use-watch-share.ts) → 画面は [`board-canvas.tsx`](./src/components/board-canvas.tsx)（盤面 → React Flow のノードは [`flow-nodes.ts`](./src/lib/flow-nodes.ts)。作り直しても測った大きさ measured を引き継ぐ）/ [`topic-workspace.tsx`](./src/components/topic-workspace.tsx) |
| ノード配置・レイアウト計算 | [`layout.ts`](./src/lib/layout.ts) / [`radial-layout.ts`](./src/lib/radial-layout.ts) / [`node-box.ts`](./src/lib/node-box.ts)。親 → 子の線と矢じりの形は [`flow-edge-shape.ts`](./src/lib/flow-edge-shape.ts)（描くのは [`flow-edge.tsx`](./src/components/flow-edge.tsx)） |
| Gemini 連携（トピック生成） | [`gemini-core.ts`](./src/lib/gemini-core.ts)（サーバー専用。モデルを替えて試す本体）+ `gemini-errors.ts` / `gemini-models.ts` / `gemini-stream.ts` / `gemini-prompt.ts` → [`gemini.ts`](./src/lib/gemini.ts)（クライアント呼び出し。答えの読み取りは純粋な [`topic-parse.ts`](./src/lib/topic-parse.ts) から読み、サーバー用のモジュールは import しない）→ [`app/api/gemini/`](./src/app/api/gemini/) |
| トピック図鑑（集合知・AI の結果の再利用） | [`topic-knowledge.ts`](./src/lib/topic-knowledge.ts)（純粋な計算）→ [`knowledge-client.ts`](./src/lib/knowledge-client.ts) / [`knowledge-server.ts`](./src/lib/knowledge-server.ts) → [`topic-database.tsx`](./src/components/topic-database.tsx) / [`app/topics/`](./src/app/topics/) |
| 図鑑の棚卸し（隠す・分類を直す・初期データ） | [`topic-archive-data.ts`](./src/lib/topic-archive-data.ts)（隠すお題・語、分類の表）→ 仕組みは [`topic-archive.ts`](./src/lib/topic-archive.ts)。同梱の手書きは [`topic-knowledge-seed-data.ts`](./src/lib/topic-knowledge-seed-data.ts)。語・お題の品質判定は [`label-quality.ts`](./src/lib/label-quality.ts) |
| キー無し時のオフライン生成 | [`mock-topics.ts`](./src/lib/mock-topics.ts) / [`starters.ts`](./src/lib/starters.ts) |
| ライブチャット連動（YouTube/Twitch） | [`live-chat-dock.tsx`](./src/components/live-chat-dock.tsx) + [`live-store.ts`](./src/lib/live-store.ts) / [`live-pulse.ts`](./src/lib/live-pulse.ts) + [`chat-parse.ts`](./src/lib/chat-parse.ts)。視聴者向けの案内（番号・ハート・お題）は [`viewer-guide.tsx`](./src/components/viewer-guide.tsx)。コメントを読んでいる間は番号を大きく（`BoardActions` の `bigCodes`）、盤面の下に「コメントで話題を選べます！」をときどき出す（[`comment-hint.tsx`](./src/components/comment-hint.tsx)。メイン・オーバーレイ・OBS 用のいっしょに見る画面） |
| リスナーのお題箱（コメントの「お題:〇〇」→ 候補 → 押すとカードにして広げ NOW） | [`listener-topics.ts`](./src/lib/listener-topics.ts)（拾い方・まとめ方。純粋な計算）→ [`use-listener-topics.ts`](./src/hooks/use-listener-topics.ts)（ページで 1 つの箱、sessionStorage）→ [`listener-topic-box.tsx`](./src/components/listener-topic-box.tsx)（コメント欄の上に 4 件・残りは下の帯のボタン）。採用は `use-board-controller.ts` の `adoptListenerTopic`、カードの印は `fromListener` |
| 配信ディレクトリ（community 一覧） | [`stream-directory.ts`](./src/lib/stream-directory.ts) → [`community-catalog.tsx`](./src/components/community-catalog.tsx) / [`app/community/`](./src/app/community/) |
| 配信者名（「〇〇 の枠」・配信一覧の名前） | 配信 URL から自動で入れる（Twitch はチャンネル名、YouTube はサーバーの `author`。[`use-community-publish.ts`](./src/hooks/use-community-publish.ts) が返す）→ `topic-workspace.tsx` が `settings.nickname` へ。✏️ で直すのは [`streamer-name-editor.tsx`](./src/components/streamer-name-editor.tsx)（配信と連携の欄・ホームの配信一覧の自分の行。直したら `nicknameByHand` で自動の上書きを止める） |
| オーバーレイ（OBS用） | [`app/overlay/`](./src/app/overlay/) + [`overlay-workspace.tsx`](./src/components/overlay-workspace.tsx) |
| お題ごとの静的なページ（検索の入口） | [`topic-pages.ts`](./src/lib/topic-pages.ts)（同梱のお題 → URL・近いお題）→ [`app/topics/[slug]/`](./src/app/topics/%5Bslug%5D/page.tsx) / [`topic-page-start.tsx`](./src/components/topic-page-start.tsx)。sitemap と図鑑の下の一覧（[`topic-page-index.tsx`](./src/components/topic-page-index.tsx)）にも出る |
| 検索まわり（title・canonical・共有カード・noindex） | [`page-metadata.ts`](./src/lib/page-metadata.ts)（各 `page.tsx` の `generateMetadata` から呼ぶ。配信用の画面は `streamPageMetadata`、キー無しデモは丸ごと noindex）。ホームの最初の HTML は [`home-intro.tsx`](./src/components/home-intro.tsx)（保存したマップを読む前に出す紹介。検索のクローラーが読む） |
| AI の学習・取り込みへの守り（robots.txt・llms.txt・TDM の予約・おとりの道＝robots.txt で全員に止めたページで、来るのは robots.txt を守らない取り込みだけ） | [`aiGuard.ts`](./src/lib/aiGuard.ts)（全サービス共通・自動生成なので直さない。正本は `~/.claude/skills/new-cf-service/templates/project/shared/`）→ [`app/robots.txt/route.ts`](./src/app/robots.txt/route.ts)（今の Allow / Disallow を渡す）/ [`ai-notice.tsx`](./src/components/ai-notice.tsx)（layout の最後に置く案内）/ `next.config.ts` の `tdm-reservation`（通常ビルドのみ）。`public/llms.txt`・`public/.well-known/`・`public/_archive/` も自動生成 |
| 話した話題のまとめ（NOW の履歴・タイムスタンプ） | [`talk-log.ts`](./src/lib/talk-log.ts)（ボードをまたいで 1 本の時系列）→ [`use-talk-log.ts`](./src/hooks/use-talk-log.ts)（記録）/ [`talk-summary.tsx`](./src/components/talk-summary.tsx)（設定画面） |
| 自分の AI キー（利用者が入れる Gemini のキー） | [`ai-key-settings.tsx`](./src/components/ai-key-settings.tsx) + [`ai-key.ts`](./src/lib/ai-key.ts)（接続テストの文）/ [`ai-key-steps.tsx`](./src/components/ai-key-steps.tsx)（作り方。使い方ページと共用）。サーバー側は `api/gemini` の `ownKey`。AI の上限のお知らせから設定のこの欄を開くのは [`settings-open.ts`](./src/lib/settings-open.ts) |
| 別の端末へ引き継ぐ（引き継ぎコード） | [`transfer.ts`](./src/lib/transfer.ts)（コードで暗号化・受け取ったボードの足し方）→ [`transfer-client.ts`](./src/lib/transfer-client.ts) / [`transfer-store.ts`](./src/lib/transfer-store.ts) + [`app/api/transfer/`](./src/app/api/transfer/) / [`device-transfer.tsx`](./src/components/device-transfer.tsx) |
| お気に入り・付箋 | [`favorites.ts`](./src/lib/favorites.ts) / [`sticky-note-panel.tsx`](./src/components/sticky-note-panel.tsx)。自分の付箋（`memo`）はサーバーへ送らない（`withoutMemos`）。解説ボタンの解説は別の `explain` に貼り、いっしょに見る画面・オーバーレイ・みんなが作った話題マップにも出す（青い付箋。書き換えはできず外すだけ） |
| 話題ルーレット・「話した」の印・NOW の経過時間 | [`roulette.ts`](./src/lib/roulette.ts)（選び方）→ `use-board-controller.ts` の `spinRoulette` / [`use-roulette.ts`](./src/hooks/use-roulette.ts)（光らせる）/ [`pin-banner.tsx`](./src/components/pin-banner.tsx) |
| 公開 API の守り（回数制限・共有リンクの鍵） | [`rate-limit.ts`](./src/lib/rate-limit.ts) / [`live-store.ts`](./src/lib/live-store.ts) の `saveShare` |
| 重い話題の相談窓口（死にたい・自傷など） | [`crisis.ts`](./src/lib/crisis.ts)（正本は哲マロの `shared/crisis.ts`。人が書いたお題は広い判定、AI のカードは狭い判定）→ [`crisis-lines.tsx`](./src/components/crisis-lines.tsx)（ホームの入力の下・NOW の帯の下・いっしょに見る画面。OBS には出さない） |
| 公開する文のフィルタ（個人情報・暴言・晒し・差別語。重い悩みは通す） | [`public-text.ts`](./src/lib/public-text.ts)（図鑑・人気のお題・みんなのマップ・AI への指示で共通）。実名の悪口など文字で見分けられないものは `topic-archive-data.ts` で手作業で隠す |
| ショートカット | [`use-hotkeys.ts`](./src/hooks/use-hotkeys.ts)（効かせない場面の判定は [`key-guards.ts`](./src/lib/key-guards.ts)。拡大縮小の F / 0 / ± は `board-canvas.tsx`） |
| 未完了タスク | [`task.md`](./task.md) |
| AI に批評させた記録と判断待ちの提案（ぬぬはらの決定ではない） | [`docs/critique.md`](./docs/critique.md) |
| クレジット表記（配信・動画の概要欄に書いてもらう文） | [`credit.ts`](./src/lib/credit.ts)（文面の元）→ [`credit-notice.tsx`](./src/components/credit-notice.tsx)（使い方ページの「配信・動画で使うとき」。コピー付き）。README の「クレジット表記のお願い」も同じ文なので、変えるときは両方そろえる |
| セットアップ・キー・公開URL・運用（図鑑の自動育成・広告・使用量） | [`docs/setup.md`](./docs/setup.md)（README は利用者向けなので、ここには置かない） |

## 読まない（日常改修）

| ファイル | 理由 | 代わり |
| -------- | ---- | ------ |
| `HISTORY.md`（作った場合） | アーカイブ | `git log` |
| 長い製品メモの全文 | トークン消費 | `task.md` / 上表の入口 |

## 2つのビルド先（取り違え注意）

このアプリは **2箇所** にデプロイされる。片方だけ直して壊さないこと。

| 先 | ビルド | 特徴 |
| --- | ------ | ---- |
| GitHub Pages（キー無しデモ） | `npm run build:pages`（[`scripts/build-pages.sh`](./scripts/build-pages.sh)、`STATIC_EXPORT=1`） | `src/app/api` と `watch/[id]` を一時退避して `next build` する静的エクスポート。API route・動的ルートを増やしたら [`.github/workflows/pages.yml`](./.github/workflows/pages.yml) の `build:pages` が壊れないか確認 |
| Vercel（Gemini 連携あり） | `npm run build`（通常ビルド） | `GEMINI_API_KEY` / `YOUTUBE_API_KEY` はサーバー専用。**クライアントに漏らさない**（[`env-secret.ts`](./src/lib/env-secret.ts) 参照） |

- `next.config.ts` は `STATIC_EXPORT=1` の有無で `output: "export"` を切り替える。ここを直接いじらず、両ビルドで `npm test` → 該当ビルドコマンドを通す
- API route を追加したら、静的エクスポートでも壊れないか（`build:pages` が退避対象に含めているか）を確認する

## コマンド

| 用途 | コマンド |
| ---- | -------- |
| 開発サーバー | `npm run dev`（127.0.0.1:43173） |
| テスト / Lint / 型 | `npm test` / `npm run lint` / `npm run typecheck` |
| 通常ビルド（Vercel） | `npm run build` |
| 静的ビルド（GitHub Pages） | `npm run build:pages` |

## 制約

- Twitch は匿名でブラウザから公開チャットを読むだけ。トークンを要求する実装にしない
- 実キー（`GEMINI_API_KEY` 等）はコミットしない。`.env.example` のみ更新
- キー無しでも動くこと（オフライン生成・テストコメント）が前提。新機能もこのフォールバックを維持する
- 公開が前提。「みんなに共有しない」の設定は入れない（2026-09-30 に決定）。付箋だけは自分用なので、読める形ではサーバーへ送らない（引き継ぎはブラウザで暗号化してから預ける）

## Git

切りの良いところで日本語メッセージで commit し `origin` へ push する。`.ts` / `.tsx` を変えたら `npm test` と `npm run lint` と `npm run typecheck` を通してから push する（CI は型で落ちるとテスト・ビルドまで進まないので、テストが通っても型で止まる。2026-11-24 NunuDB web で起きた）。

Windows の既定ターミナルは PowerShell（[`.vscode/settings.json`](./.vscode/settings.json)）。bash 形式の heredoc は使わず、1行メッセージか PowerShell here-string（`@'...'@`）/ `git commit -F` を使う。

セッションをまたいで未コミットの変更が放置されるのを防ぐため、[`.claude/settings.json`](./.claude/settings.json) に Stop フックを設定済み（セッション終了時に `git status --porcelain` を確認し、残っていれば警告を出す）。警告が出たら区切りの良いところでコミット・push する。

## ドキュメント

- 完了タスク → `task.md` から削除（履歴は `git log`）
- 画面の言葉は [`docs/quality-review.md`](./docs/quality-review.md) の用語集にそろえる（マップ・NOW・ハート・広げる・付箋・お題。コードの名前は board のままでよい）
- README は利用者向け（何ができるか・つかいかた・クレジット表記のお願い）のみ。起動手順・キー・運用は `docs/setup.md`。製品メモが増えるなら `docs/product/` を新設
- 800 行を超えるファイルは責務単位で分割する（2026-10-01 に `use-board-controller.ts` と `gemini-core.ts` を分けた。現状 `board-ops.ts` が約 700 行で最大 — 増やすなら `begin*` / `fill*` / 戻す系を `board-expand.ts` へ分ける）
- クライアントから `/api/*` を呼ぶときは [`api-base.ts`](./src/lib/api-base.ts) の `apiPath` / `isNoServerResponse` を使う（GitHub Pages の 404 / 405 / HTML の返事をオフラインの動きに切り替える）

## 層の決まり（どこを書き換えてよいか）

- 事実（読み書きする）: task.md・AGENTS.md・docs/setup.md・docs/quality-review.md・docs/critique.md。済んだ節は docs/history/ へ移す（入口の task.md と AGENTS.md は 20KB まで）
- 原本（書き換えない）: docs/history/ の記録・docs/critique/ の批評の記録
- 成果物（手で直さない。元かスクリプトを直して作り直す）: out/・.next/・graphify-out/・tsconfig*.tsbuildinfo
