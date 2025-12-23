// 振り返り質問配列（50個以上）
const questions = [
    "今年最も成長したと感じることは何ですか？",
    "今年新しく始めた習慣はありますか？",
    "今年最も印象に残った出来事は何ですか？",
    "今年読んだ本の中で心に残ったものは？",
    "今年出会った人の中で影響を受けた人は？",
    "今年最も挑戦したことは何ですか？",
    "今年の目標は達成できましたか？",
    "今年最も楽しかった瞬間を思い出してください",
    "今年学んだ最も重要な教訓は何ですか？",
    "今年の失敗から得られた学びはありますか？",
    "今年最も感謝していることは何ですか？",
    "今年変化した価値観はありますか？",
    "今年の自分を一言で表すとしたら？",
    "今年頑張った自分を褒めるとしたら？",
    "今年手放せてよかったものは何ですか？",
    "今年新しく発見した自分の強みは？",
    "今年克服できた恐怖や不安はありますか？",
    "今年の健康面での変化はありましたか？",
    "今年の人間関係で良い変化はありましたか？",
    "今年最もワクワクした計画は何でしたか？",
    "今年の仕事・学業で一番の成果は？",
    "今年訪れた場所で印象的だったのは？",
    "今年始めた趣味や興味は何ですか？",
    "今年の食べ物の思い出で特別なものは？",
    "今年観た映画や番組で感動したのは？",
    "今年聞いた音楽で心に残ったのは？",
    "今年の季節の中で最も好きだった時期は？",
    "今年の家族との時間で特別だったのは？",
    "今年の友人との思い出で忘れられないのは？",
    "今年自分にとって勇気が必要だった瞬間は？",
    "今年の創作活動や表現で満足したものは？",
    "今年の運動や身体活動での成長は？",
    "今年の学習で最も興味深かった分野は？",
    "今年のお金の使い方で良かった選択は？",
    "今年の時間の使い方で改善できたことは？",
    "今年のデジタル環境での変化はありましたか？",
    "今年の社会貢献や他者への貢献はありましたか？",
    "今年の環境への配慮で始めたことは？",
    "今年のストレス管理で効果的だった方法は？",
    "今年の睡眠習慣で改善できたことは？",
    "今年のコミュニケーションスキルの向上は？",
    "今年の問題解決能力で成長を感じた場面は？",
    "今年のリーダーシップを発揮した瞬間は？",
    "今年のチームワークで印象的だった体験は？",
    "今年の創造性を発揮できた場面は？",
    "今年の忍耐力が試された出来事は？",
    "今年の柔軟性や適応力を感じた瞬間は？",
    "今年の計画性や組織力の向上は？",
    "今年の集中力向上のために試した方法は？",
    "今年の決断力を発揮した重要な場面は？",
    "来年に向けて今から準備したいことは？",
    "来年の目標設定で大切にしたい価値観は？",
    "来年挑戦したい新しい分野は何ですか？",
    "来年深めたい人间関係はありますか？",
    "来年手放したい習慣や考え方は？",
    "来年の理想の生活スタイルはどんなものですか？"
];

// DOM要素（DOMContentLoaded後に取得）
let countdownDisplay, questionElement, nextQuestionInfo, newYearMessage, fullscreenBtn, refreshQuestionBtn;

// 目標日時（2026年1月1日 00:00:00 ローカルタイム）
const targetDate = new Date(2026, 0, 1, 0, 0, 0);

// 現在の質問のインデックス
let currentQuestionIndex = -1;
let isNewYear = false;
let isManuallyUpdated = false; // 手動更新フラグ
let manualUpdateTimer = null;  // 手動更新タイマー

// ユーティリティ関数
function pad2(num) {
    return num.toString().padStart(2, '0');
}

function getTimeParts(milliseconds) {
    if (milliseconds <= 0) {
        return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }
    
    const totalSeconds = Math.floor(milliseconds / 1000);
    const days = Math.floor(totalSeconds / (24 * 60 * 60));
    const hours = Math.floor((totalSeconds % (24 * 60 * 60)) / (60 * 60));
    const minutes = Math.floor((totalSeconds % (60 * 60)) / 60);
    const seconds = totalSeconds % 60;
    
    return { days, hours, minutes, seconds };
}

function getQuestionIndex(hour) {
    return hour % questions.length;
}

function getMinutesUntilNextHour() {
    const now = new Date();
    const nextHour = new Date(now);
    nextHour.setHours(now.getHours() + 1, 0, 0, 0);
    const diff = nextHour - now;
    return Math.ceil(diff / (1000 * 60));
}

function updateCountdown() {
    const now = new Date();
    const timeDifference = targetDate - now;
    
    if (timeDifference <= 0 && !isNewYear) {
        // 新年到達
        isNewYear = true;
        const timeUnits = countdownDisplay.querySelectorAll('.time-unit .time-segment');
        timeUnits[0].textContent = '00'; // 日
        timeUnits[1].textContent = '00'; // 時
        timeUnits[2].textContent = '00'; // 分
        timeUnits[3].textContent = '00'; // 秒
        newYearMessage.classList.add('show');
        questionElement.textContent = '新年おめでとうございます！素晴らしい一年をお過ごしください 🎊';
        nextQuestionInfo.textContent = '';
        return;
    }
    
    if (timeDifference > 0) {
        const { days, hours, minutes, seconds } = getTimeParts(timeDifference);
        const timeUnits = countdownDisplay.querySelectorAll('.time-unit .time-segment');
        
        timeUnits[0].textContent = pad2(days);   // 日
        timeUnits[1].textContent = pad2(hours);  // 時
        timeUnits[2].textContent = pad2(minutes); // 分
        timeUnits[3].textContent = pad2(seconds); // 秒
    }
}

function updateQuestion() {
    if (isNewYear) return;
    
    const now = new Date();
    const currentHour = now.getHours();
    const questionIndex = getQuestionIndex(currentHour);
    
    // 手動更新中でない場合のみ時間ベースで質問を更新
    if (!isManuallyUpdated && questionIndex !== currentQuestionIndex) {
        currentQuestionIndex = questionIndex;
        questionElement.textContent = questions[questionIndex];
        
        // アニメーション効果
        questionElement.style.opacity = '0';
        setTimeout(() => {
            questionElement.style.opacity = '1';
        }, 100);
    }
    
    // 次の質問までの時間（手動更新中は表示を変更）
    if (isManuallyUpdated && manualUpdateTimer) {
        // 手動更新モードの残り時間を計算（大雑把な表示）
        nextQuestionInfo.textContent = '手動質問表示中（5分後に自動復帰）';
    } else {
        const minutesLeft = getMinutesUntilNextHour();
        if (minutesLeft <= 1) {
            nextQuestionInfo.textContent = '次の問いまで：まもなく';
        } else {
            nextQuestionInfo.textContent = `次の問いまで：${minutesLeft - 1}分`;
        }
    }
}

function refreshQuestion() {
    console.log('refreshQuestion関数が呼び出されました');
    console.log('questions配列の長さ:', questions.length);
    
    const randomIndex = Math.floor(Math.random() * questions.length);
    console.log('選択されたインデックス:', randomIndex);
    console.log('選択された質問:', questions[randomIndex]);
    
    // 手動更新フラグを設定
    isManuallyUpdated = true;
    
    // 既存のタイマーがあればクリア
    if (manualUpdateTimer) {
        clearTimeout(manualUpdateTimer);
    }
    
    // 5分後に自動復帰
    manualUpdateTimer = setTimeout(() => {
        isManuallyUpdated = false;
        manualUpdateTimer = null;
        console.log('手動更新モードを終了、時間ベース質問に復帰');
        
        // 現在時刻の質問に戻す
        const now = new Date();
        const currentHour = now.getHours();
        const questionIndex = getQuestionIndex(currentHour);
        currentQuestionIndex = questionIndex;
        questionElement.textContent = questions[questionIndex];
        
        // アニメーション効果
        questionElement.style.opacity = '0';
        setTimeout(() => {
            questionElement.style.opacity = '1';
        }, 100);
    }, 5 * 60 * 1000); // 5分
    
    currentQuestionIndex = randomIndex;
    questionElement.textContent = questions[randomIndex];
    
    // アニメーション効果
    questionElement.style.opacity = '0';
    setTimeout(() => {
        questionElement.style.opacity = '1';
        console.log('質問更新完了');
    }, 100);
}

function toggleFullscreen() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(err => {
            console.log('フルスクリーンモードに入れませんでした:', err);
        });
    } else {
        document.exitFullscreen();
    }
}

// DOMが完全に読み込まれてから実行
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM読み込み完了');
    
    // DOM要素を取得
    countdownDisplay = document.getElementById('countdown');
    questionElement = document.getElementById('question');
    nextQuestionInfo = document.getElementById('nextQuestionInfo');
    newYearMessage = document.getElementById('newYearMessage');
    fullscreenBtn = document.getElementById('fullscreenBtn');
    refreshQuestionBtn = document.getElementById('refreshQuestionBtn');
    
    // イベントリスナー
    console.log('イベントリスナーを設定中...');
    console.log('fullscreenBtn:', fullscreenBtn);
    console.log('refreshQuestionBtn:', refreshQuestionBtn);

    fullscreenBtn.addEventListener('click', toggleFullscreen);
    refreshQuestionBtn.addEventListener('click', () => {
        console.log('質問更新ボタンがクリックされました');
        refreshQuestion();
    });

    // フルスクリーンの状態変更を監視
    document.addEventListener('fullscreenchange', () => {
        if (document.fullscreenElement) {
            fullscreenBtn.textContent = 'フルスクリーン終了';
        } else {
            fullscreenBtn.textContent = 'フルスクリーン';
        }
    });

    // キーボードショートカット
    document.addEventListener('keydown', (e) => {
        switch(e.key) {
            case 'f':
            case 'F':
                toggleFullscreen();
                break;
            case 'r':
            case 'R':
                refreshQuestion();
                break;
            case 'Escape':
                if (document.fullscreenElement) {
                    document.exitFullscreen();
                }
                break;
        }
    });

    // CSS transitionの設定
    questionElement.style.transition = 'opacity 0.3s ease';

    // 初期化と定期実行
    function init() {
        console.log('アプリ初期化中...');
        console.log('DOM要素チェック:');
        console.log('- countdownDisplay:', countdownDisplay);
        console.log('- questionElement:', questionElement);
        console.log('- refreshQuestionBtn:', refreshQuestionBtn);
        
        updateCountdown();
        updateQuestion();
        
        console.log('初期化完了');
    }

    // 1秒ごとに更新
    init();
    setInterval(() => {
        updateCountdown();
        updateQuestion();
    }, 1000);

    console.log('🎊 年越しカウントダウンアプリが開始されました！');
    console.log('ショートカットキー: F=フルスクリーン, R=質問更新, Escape=フルスクリーン終了');
    console.log(`目標日時: ${targetDate.toLocaleString()}`);
});
