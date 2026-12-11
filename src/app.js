'use strict';

// ===== データモデル (data-model.md 参照) =====

// Hand.value の値セット
const HANDS = ['グー', 'チョキ', 'パー'];

// Score の初期状態 (data-model.md: Score の初期値)
let score = { wins: 0, losses: 0, draws: 0 };

// 直前の対戦結果 (data-model.md: AppState.lastResult)
let lastResult = null;

// ===== ゲームロジック =====

/**
 * CPUの手をランダムに生成する。
 * Math.random() を使用し、各手の出現確率はほぼ均等 (SC-002)。
 * @returns {string} Hand.value のいずれか
 */
function getCpuHand() {
  return HANDS[Math.floor(Math.random() * HANDS.length)];
}

/**
 * じゃんけんの勝敗を判定する。
 * 勝敗ルール: data-model.md RoundResult の勝敗ルール表に従う。
 * @param {string} userHand - ユーザーの手 (Hand.value)
 * @param {string} cpuHand  - CPUの手 (Hand.value)
 * @returns {'勝ち'|'負け'|'あいこ'} RoundResult.outcome
 */
function judge(userHand, cpuHand) {
  if (userHand === cpuHand) return 'あいこ';
  if (
    (userHand === 'グー'   && cpuHand === 'チョキ') ||
    (userHand === 'チョキ' && cpuHand === 'パー')   ||
    (userHand === 'パー'   && cpuHand === 'グー')
  ) {
    return '勝ち';
  }
  return '負け';
}

// ===== DOM 参照 =====

const choiceButtons = document.querySelectorAll('.choice-btn');
const userHandEl    = document.getElementById('user-hand');
const cpuHandEl     = document.getElementById('cpu-hand');
const outcomeEl     = document.getElementById('outcome');
const scoreWinsEl   = document.getElementById('score-wins');
const scoreLossesEl = document.getElementById('score-losses');
const scoreDrawsEl  = document.getElementById('score-draws');
const resetBtn      = document.getElementById('reset-btn');

// ===== DOM 更新 =====

/**
 * スコアボードの表示を現在の score オブジェクトに同期する。
 * (FR-005: セッション内スコアをリアルタイムに表示)
 */
function renderScore() {
  scoreWinsEl.textContent   = score.wins;
  scoreLossesEl.textContent = score.losses;
  scoreDrawsEl.textContent  = score.draws;
}

/**
 * 対戦結果エリアに RoundResult を反映する。
 * (FR-004: ユーザーの手・CPUの手・勝敗結果を同一画面に表示)
 * (FR-007: 結果表示は日本語)
 * @param {string} userHand
 * @param {string} cpuHand
 * @param {'勝ち'|'負け'|'あいこ'} outcome
 */
function renderResult(userHand, cpuHand, outcome) {
  userHandEl.textContent = userHand;
  cpuHandEl.textContent  = cpuHand;

  outcomeEl.textContent = outcome;
  outcomeEl.className   = 'outcome';
  if (outcome === '勝ち')   outcomeEl.classList.add('win');
  if (outcome === '負け')   outcomeEl.classList.add('lose');
  if (outcome === 'あいこ') outcomeEl.classList.add('draw');
}

/**
 * 結果エリアとスコアボードを初期状態に戻す。
 * (FR-006: リセット操作)
 */
function renderReset() {
  userHandEl.textContent = '―';
  cpuHandEl.textContent  = '―';
  outcomeEl.textContent  = '';
  outcomeEl.className    = 'outcome';
  renderScore();
}

// ===== イベントハンドラ =====

/**
 * 手の選択ボタンのクリック処理。
 * 連打防止のためボタンを一時的に無効化し、結果表示後に再有効化する。
 * (エッジケース: 高速連打による結果混在の防止)
 */
function handleChoiceClick(event) {
  const userHand = event.currentTarget.dataset.hand;
  if (!HANDS.includes(userHand)) return;

  // ボタンを無効化（連打防止）
  choiceButtons.forEach(btn => { btn.disabled = true; });

  const cpuHand = getCpuHand();
  const outcome = judge(userHand, cpuHand);

  // RoundResult を記録
  lastResult = { userHand, cpuHand, outcome };

  // Score を更新 (data-model.md: Score の状態遷移)
  if (outcome === '勝ち')   score.wins   += 1;
  if (outcome === '負け')   score.losses += 1;
  if (outcome === 'あいこ') score.draws  += 1;

  // DOM を更新
  renderResult(userHand, cpuHand, outcome);
  renderScore();

  // ボタンを再有効化
  choiceButtons.forEach(btn => { btn.disabled = false; });
}

/**
 * リセットボタンのクリック処理。
 * Score をすべて 0 に戻し、表示をクリアする。
 * (FR-006, SC-003: 1秒以内にリセット完了)
 */
function handleResetClick() {
  score      = { wins: 0, losses: 0, draws: 0 };
  lastResult = null;
  renderReset();
}

// ===== 初期化 =====

choiceButtons.forEach(btn => {
  btn.addEventListener('click', handleChoiceClick);
});

resetBtn.addEventListener('click', handleResetClick);

// 初期スコア表示 (US2: アプリ起動時すべて0)
renderScore();
