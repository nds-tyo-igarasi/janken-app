# Implementation Plan: じゃんけんアプリ

**Branch**: `001-janken-app` | **Date**: 2026-12-11 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `specs/001-janken-app/spec.md`

## Summary

ユーザーがグー・チョキ・パーを選択してCPUと対戦し、勝敗結果とセッションスコアをリアルタイムに確認できる1画面Webアプリを構築する。技術スタックはHTML5 + CSS3 + バニラJavaScriptとし、ビルドツール不要でブラウザから直接実行できる構成とする。

## Technical Context

**言語/バージョン**: HTML5、CSS3、JavaScript ES2020+

**主要依存関係**: なし（バニラJS）

**ストレージ**: なし（JavaScriptメモリ内変数のみ。セッション管理）

**テスト**: 手動テスト（quickstart.mdのシナリオに基づく）

**ターゲットプラットフォーム**: モダンブラウザ（Chrome / Firefox / Safari / Edge 最新版）

**プロジェクトタイプ**: シングルページWebアプリ

**パフォーマンス目標**: 手の選択から結果表示まで1秒以内（SC-001）、リセット操作から反映まで1秒以内（SC-003）

**制約**: ストレージ不使用・フレームワーク不使用・ビルドツール不使用

**スコープ**: 1プレイヤー対CPU・3ファイル（HTML/CSS/JS）

## Constitution Check

プロジェクト固有のConstitutionは未設定（テンプレートのまま）のため、違反なし。

## Project Structure

### Documentation（このフィーチャー）

```text
specs/001-janken-app/
├── plan.md              # このファイル（/speckit-planの出力）
├── research.md          # Phase 0 出力
├── data-model.md        # Phase 1 出力
├── quickstart.md        # Phase 1 出力
├── contracts/
│   └── ui-contract.md   # Phase 1 出力
└── tasks.md             # Phase 2 出力（/speckit-tasksで生成）
```

### Source Code（リポジトリルート）

```text
src/
├── index.html   # エントリポイント（UIマークアップ）
├── style.css    # スタイルシート
└── app.js       # ゲームロジック・状態管理・DOM操作
```

**構成の根拠**: 3エンティティ（Hand・RoundResult・Score）と3インタラクション（選択・判定・リセット）のみで構成されるシンプルなアプリのため、単一プロジェクト・3ファイル構成が最適。
