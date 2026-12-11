# 要件品質レビュー Checklist: じゃんけんアプリ

**Purpose**: ピアレビュアーが仕様全体（UX・ゲームロジック・非機能要件）の品質を評価するための要件品質チェックリスト
**Created**: 2026-12-11
**Feature**: [spec.md](../spec.md)

**Note**: このチェックリストは `/speckit-checklist` コマンドにより生成されたレビュアー所有の要件品質レビュー成果物です。
**Review Ownership**: `[x]` はレビュアーが要件品質基準を満たすと判断した場合にのみ付ける。実装作業の完了を意味しない。
**Marker Semantics**: 各項目は「要件の書き方」を評価する。実装やシステム動作の確認ではない。

---

## 要件の完全性（Requirement Completeness）

- [ ] CHK001 - グー・チョキ・パーの3択以外の入力（無効な手）に対する要件は定義されているか？ [Completeness, Gap, Spec §FR-001]
- [ ] CHK002 - ゲームが開始できない状態（例：JS無効、ブラウザ非対応）に対するフォールバック要件は定義されているか？ [Completeness, Gap]
- [ ] CHK003 - 結果表示エリアの「初期状態」（対戦前の表示内容）は仕様に明記されているか？ [Completeness, Spec §FR-004]
- [ ] CHK004 - セッション終了（ブラウザを閉じる）時の挙動について要件に明記されているか？ [Completeness, Spec Assumptions]
- [ ] CHK005 - スコアが取りうる最大値（上限）に関する要件は定義されているか？ [Completeness, Gap, Spec §FR-005]

---

## 要件の明確性（Requirement Clarity）

- [ ] CHK006 - 「リアルタイムに表示」（FR-005）はいつ更新されるかが具体的に定義されているか？（例：ボタン押下直後、CPUの手が決定した後など） [Clarity, Spec §FR-005]
- [ ] CHK007 - 「同一画面に表示」（FR-004）の画面レイアウト上の位置・順序は仕様書またはUI契約書で定義されているか？ [Clarity, Spec §FR-004]
- [ ] CHK008 - SC-004「直感的なUI」の合格基準が客観的・計測可能な形で定義されているか？ [Clarity, Measurability, Spec §SC-004]
- [ ] CHK009 - 「CPUの手をランダムに決定する」（FR-002）において、ランダム性の品質基準（偏りの許容範囲）はSC-002以外の箇所でも言及されているか、あるいはSC-002が唯一の基準として明確に位置づけられているか？ [Clarity, Spec §FR-002, §SC-002]
- [ ] CHK010 - 「あいこ」の場合に再試合を行うか否かが仕様に明記されているか？ [Clarity, Gap, Spec §US1]

---

## 要件の一貫性（Requirement Consistency）

- [ ] CHK011 - spec.md の FR-007「日本語表示」の要件は、contracts/ui-contract.md のUI仕様と一貫しているか？ [Consistency, Spec §FR-007]
- [ ] CHK012 - spec.md の Assumptions「ブラウザを閉じるとスコアが消える」と FR-005「セッション内スコアをリアルタイム表示」は矛盾なく整合しているか？ [Consistency, Spec Assumptions, §FR-005]
- [ ] CHK013 - data-model.md の `RoundResult.outcome` の enum値（`'勝ち'`/`'負け'`/`'あいこ'`）は spec.md の FR-007 および User Story の受け入れシナリオと一致しているか？ [Consistency, data-model.md §RoundResult]
- [ ] CHK014 - spec.md の Edge Cases に記載の「高速連打」対策の要件は、FR-001〜FR-007 のいずれかの要件と明示的に紐づいているか？ [Consistency, Spec §Edge Cases]

---

## 受け入れ基準の品質（Acceptance Criteria Quality）

- [ ] CHK015 - User Story 1〜3 の各受け入れシナリオは、Given/When/Then 形式で検証可能な形式になっているか？ [Measurability, Spec §US1-US3]
- [ ] CHK016 - SC-001「1秒以内に結果表示」は、計測する開始点（ボタン押下直後）と終了点（表示完了）が明確に定義されているか？ [Measurability, Spec §SC-001]
- [ ] CHK017 - SC-002「33±10%」のランダム性基準は、100回という試行回数の根拠が示されているか、またその基準が統計的に妥当か説明されているか？ [Measurability, Spec §SC-002]

---

## シナリオカバレッジ（Scenario Coverage）

- [ ] CHK018 - CPU が連続して同じ手を出し続ける偏りのシナリオに対する要件は定義されているか？ [Coverage, Edge Case, Spec §SC-002]
- [ ] CHK019 - スコアが0の状態でリセットボタンを押した場合の要件は定義されているか？ [Coverage, Edge Case, Spec §US3]
- [ ] CHK020 - ユーザーが対戦を一度も行わずにリセットボタンを押した場合の挙動は仕様に定義されているか？ [Coverage, Edge Case, Spec §FR-006]

---

## 非機能要件（Non-Functional Requirements）

- [ ] CHK021 - レスポンシブ対応の対象デバイス・ブレイクポイントは contracts/ui-contract.md と Spec の Assumptions で整合が取れているか？ [Completeness, Spec Assumptions, contracts/ui-contract.md]
- [ ] CHK022 - アクセシビリティ要件（スクリーンリーダー等）が「v1スコープ外」として明示除外されていることは、将来バージョンへの移行リスクとともに記録されているか？ [Coverage, Spec Assumptions]
- [ ] CHK023 - 「モダンブラウザ最新版」以外（例：古いブラウザ、プライベートモード）への対応方針は仕様に明記されているか？ [Completeness, Gap, Spec Assumptions]

---

## 依存関係と前提条件（Dependencies & Assumptions）

- [ ] CHK024 - 「フレームワーク不使用」の決定が仕様または設計書に根拠とともに記録されているか？ [Traceability, research.md]
- [ ] CHK025 - Assumptions に記載の「2人対戦はスコープ外」は、将来的な拡張要件として別途管理される予定があるか？ [Assumption, Spec Assumptions]

---

## Notes

- 各項目は「要件の書き方」を評価する。実装やシステム動作の確認ではない
- `[x]` はレビュアーが要件品質基準を満たすと判断した場合にのみ付ける
- `/speckit-implement` はチェックリストのチェック状態をゲートとして読み取るが、マーカーは変更しない
- `checklists/requirements.md` は `/speckit-specify` と `/speckit-clarify` が管理する別の組み込みチェックリスト
- 発見事項はインラインコメントとして追記してよい
