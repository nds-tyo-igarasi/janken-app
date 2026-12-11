# Tasks: じゃんけんアプリ

**Input**: `specs/001-janken-app/` の設計ドキュメント一式

**Prerequisites**: plan.md ✅、spec.md ✅、research.md ✅、data-model.md ✅、contracts/ui-contract.md ✅

**Organization**: ユーザーストーリー単位でタスクをグループ化し、各ストーリーを独立して実装・テスト・デリバリーできるように構成する。

## フォーマット: `[ID] [P?] [Story] 説明`

- **[P]**: 並列実行可能（別ファイル、未完了タスクへの依存なし）
- **[Story]**: 対応するユーザーストーリー（US1、US2、US3）

---

## Phase 1: セットアップ（共有インフラ）

**目的**: プロジェクト構造の初期化

- [x] T001 `src/` ディレクトリを作成し、`src/index.html`・`src/style.css`・`src/app.js` の空ファイルを配置する（plan.md のプロジェクト構成に従う）
- [x] T002 [P] `src/index.html` にHTML5ボイラープレートを記述し、`style.css` と `app.js` を読み込むリンクを設定する
- [x] T003 [P] `src/style.css` に基本リセットCSSとレイアウト用のルート変数を定義する

**チェックポイント**: `src/index.html` をブラウザで開いたとき、空白ページが正常表示される

---

## Phase 2: 基盤（全ストーリーの前提条件）

**目的**: 全ユーザーストーリーが依存するコアロジックを実装する

⚠️ **CRITICAL**: このフェーズが完了するまでユーザーストーリーの実装を開始しない

- [x] T004 `src/app.js` に `Hand` の値セット（`['グー', 'チョキ', 'パー']`）と、`Score` の初期状態オブジェクト（`{ wins: 0, losses: 0, draws: 0 }`）を定義する（data-model.md: Hand.value、Score の初期値に従う）
- [x] T005 `src/app.js` に勝敗判定関数 `judge(userHand, cpuHand)` を実装する。戻り値は `'勝ち'`・`'負け'`・`'あいこ'` のいずれか（data-model.md: RoundResult の勝敗ルール表に従う）
- [x] T006 `src/app.js` に `Math.random()` を使ったCPU手生成関数 `getCpuHand()` を実装する（research.md: ランダム生成の決定に従う）

**チェックポイント**: ブラウザのコンソールで `judge('グー', 'チョキ')` → `'勝ち'`、`judge('グー', 'グー')` → `'あいこ'` が確認できる

---

## Phase 3: User Story 1 - 1人でCPUと対戦する (Priority: P1) 🎯 MVP

**Goal**: ユーザーがグー・チョキ・パーを選ぶとCPUが手を出し、勝敗が日本語で表示される

**Independent Test**: quickstart.md シナリオ 1・2 を実行し、結果が1秒以内に正しく表示されることを確認する

### User Story 1 の実装

- [x] T007 [US1] `src/index.html` に手の選択ボタン3つ（グー・チョキ・パー）と結果表示エリアをマークアップする（contracts/ui-contract.md: 画面構成・手の選択ボタン仕様に従う）
- [x] T008 [P] [US1] `src/style.css` に手の選択ボタンのスタイル（タップしやすいサイズ: 高さ44px以上）とレスポンシブレイアウト（最小幅360px対応）を実装する（contracts/ui-contract.md: レスポンシブ対応仕様に従う）
- [x] T009 [US1] `src/app.js` に各ボタンのクリックイベントハンドラを実装する。クリック時に `getCpuHand()` と `judge()` を呼び出し、`RoundResult` を生成してDOMの結果エリアを更新する（data-model.md: RoundResult.userHand・RoundResult.cpuHand・RoundResult.outcome の定義に従う）
- [x] T010 [US1] `src/app.js` の結果エリア更新処理で、ユーザーの手・CPUの手・勝敗結果を日本語でDOMに反映する（spec.md: FR-004、FR-007）

**チェックポイント**: quickstart.md シナリオ 1・2 が通過する。手を選択してから1秒以内に結果が表示される（SC-001）

---

## Phase 4: User Story 2 - スコアを確認する (Priority: P2)

**Goal**: セッション内の勝ち・負け・あいこの累積回数がリアルタイムに表示される

**Independent Test**: quickstart.md シナリオ 3 を実行し、3回対戦後のスコア合計が3になることを確認する

### User Story 2 の実装

- [x] T011 [US2] `src/index.html` にスコアボードエリア（勝ち・負け・あいこの表示要素）をマークアップする（contracts/ui-contract.md: スコアボード仕様に従う）
- [x] T012 [P] [US2] `src/style.css` にスコアボードのスタイルを実装する
- [x] T013 [US2] `src/app.js` の `judge()` 呼び出し後に `Score` オブジェクトを更新し（`wins`・`losses`・`draws` のいずれかを +1）、スコアボードのDOMを即座に反映する（data-model.md: Score の状態遷移に従う。spec.md: FR-005）
- [x] T014 [US2] `src/app.js` にスコアボードの初期表示（すべて0）を実装する（spec.md: User Story 2 受け入れシナリオ 2）

**チェックポイント**: quickstart.md シナリオ 3 が通過する。各ラウンド後にスコアがリアルタイム更新される

---

## Phase 5: User Story 3 - ゲームをリセットする (Priority: P3)

**Goal**: リセットボタンを押すとスコアがすべて0に戻り、結果表示もクリアされる

**Independent Test**: quickstart.md シナリオ 4 を実行し、リセット後のスコアがすべて0になることを確認する

### User Story 3 の実装

- [x] T015 [US3] `src/index.html` にリセットボタンをマークアップする（contracts/ui-contract.md: リセットボタン仕様に従う）
- [x] T016 [P] [US3] `src/style.css` にリセットボタンのスタイルを実装する
- [x] T017 [US3] `src/app.js` にリセットボタンのクリックイベントハンドラを実装する。`Score` オブジェクトをすべて0にリセットし、スコアボードと結果表示エリアのDOMをクリアする（data-model.md: Score の「リセット操作」遷移に従う。spec.md: FR-006、SC-003）

**チェックポイント**: quickstart.md シナリオ 4 が通過する。リセット操作から1秒以内にスコアが0に戻る（SC-003）

---

## Phase 6: ポリッシュ & 横断的な品質改善

**目的**: 全ストーリーにまたがる品質・UX改善

- [x] T018 [P] 連打時に結果が混在しないよう、手の選択ボタンを結果表示中は一時的に無効化する処理を `src/app.js` に追加する（spec.md: エッジケース「高速連打」対応）
- [x] T019 [P] quickstart.md シナリオ 5（ランダム性検証）・シナリオ 6（モバイル表示）を実行し、SC-002 と contracts/ui-contract.md のレスポンシブ仕様を満たすことを確認する
- [x] T020 `src/index.html` のページタイトルとブラウザタブタイトルを「じゃんけんアプリ」に設定する
- [x] T021 [P] コードを見直してコメントを整理し、変数名・関数名が data-model.md のエンティティ名と一致していることを確認する

---

## 依存関係と実行順序

### フェーズ依存関係

- **Phase 1（セットアップ）**: 依存なし。即座に開始可能
- **Phase 2（基盤）**: Phase 1 完了後に開始。全ユーザーストーリーをブロックする
- **Phase 3〜5（ユーザーストーリー）**: Phase 2 完了後に開始。互いに並列実行可能
- **Phase 6（ポリッシュ）**: 全ユーザーストーリーの完了後に実施

### ユーザーストーリー間の依存関係

- **US1 (P1)**: Phase 2 完了後に開始可能。他のストーリーへの依存なし
- **US2 (P2)**: Phase 2 完了後に開始可能。US1 の `judge()` 関数を再利用するが独立してテスト可能
- **US3 (P3)**: Phase 2 完了後に開始可能。US2 の Score オブジェクトを操作するが独立してテスト可能

### 並列実行の機会

- T002・T003 は並列実行可能（別ファイル）
- T007・T008 は並列実行可能（HTML と CSS）
- T011・T012 は並列実行可能（HTML と CSS）
- T015・T016 は並列実行可能（HTML と CSS）
- Phase 3・4・5 は Phase 2 完了後に並列実行可能（開発者が複数いる場合）

---

## 並列実行の例: User Story 1

```
# 同時に開始できるタスク（Phase 3 内）:
T007: index.html にボタンと結果エリアをマークアップ
T008: style.css にボタンスタイルとレスポンシブレイアウトを実装

# T007・T008 完了後に順次実行:
T009 → T010
```

---

## 実装戦略

### MVP（User Story 1 のみ）

1. Phase 1: セットアップ を完了する
2. Phase 2: 基盤 を完了する（全ストーリーをブロックする重要フェーズ）
3. Phase 3: User Story 1 を完了する
4. **STOP & VALIDATE**: quickstart.md シナリオ 1・2 でテストする
5. MVPとしてデモ・確認する

### インクリメンタルデリバリー

1. Phase 1 + Phase 2 → 基盤完成
2. Phase 3（US1）→ 独立テスト → デモ（MVP！）
3. Phase 4（US2）→ 独立テスト → デモ
4. Phase 5（US3）→ 独立テスト → デモ
5. Phase 6（ポリッシュ）→ 最終確認

---

## Notes

- `[P]` タスクは別ファイルへの変更のため並列実行可能
- `[Story]` ラベルは spec.md のユーザーストーリーとのトレーサビリティを保証する
- data-model.md への引用は、エンティティの制約定義の正規ソースとして参照すること
- 各フェーズのチェックポイントで動作確認してから次のフェーズに進むこと
