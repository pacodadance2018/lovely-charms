
// スマートフォン用メニューの開閉
const menuToggle = document.getElementById('menu-toggle');
const navigation = document.getElementById('navigation');

menuToggle.addEventListener('click', () => {
  navigation.classList.toggle('open');

  const isOpen = navigation.classList.contains('open');
  menuToggle.setAttribute('aria-expanded', isOpen);
  menuToggle.textContent = isOpen ? '×' : '☰';
});

// メニューを選んだら閉じる
navigation.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.textContent = '☰';
  });
});

// 応援メッセージのポップアップ
const cheerButton = document.getElementById('cheer-button');
const messageModal = document.getElementById('message-modal');
const closeMessage = document.getElementById('close-message');

// ポップアップを開く
cheerButton.addEventListener('click', () => {
  messageModal.classList.add('active');
  messageModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
});

// 閉じるボタンで閉じる
closeMessage.addEventListener('click', () => {
  messageModal.classList.remove('active');
  messageModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
});

// 背景をクリックしても閉じる
messageModal.addEventListener('click', (event) => {
  if (event.target === messageModal) {
    messageModal.classList.remove('active');
    messageModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
});

// Escapeキーでも閉じる
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && messageModal.classList.contains('active')) {
    messageModal.classList.remove('active');
    messageModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
});

// フッターに現在の年を自動表示
document.getElementById('year').textContent = new Date().getFullYear();

// 推しメン診断機能

const diagnoseButton = document.getElementById('diagnose-button');
const diagnosisResult = document.getElementById('diagnosis-result');

// 診断ボタンを押したときの処理
diagnoseButton.addEventListener('click', () => {

  // 3人の得点を用意する
  const scores = {
    YURIKA: 0,
    HIMARI: 0,
    RIA: 0
  };

  // 3つの質問の回答を取得する
  const answers = [
    document.querySelector('input[name="q1"]:checked'),
    document.querySelector('input[name="q2"]:checked'),
    document.querySelector('input[name="q3"]:checked')
  ];

  // すべて回答したか確認する
  if (answers.includes(null)) {
    diagnosisResult.textContent = '3つの質問にすべて答えてね♡';
    return;
  }

  // 回答に応じて得点を加算する
  answers.forEach((answer) => {
    scores[answer.value]++;
  });

  // 一番得点が高いメンバーを調べる
  const winner = Object.keys(scores).reduce((a, b) => {
    return scores[a] >= scores[b] ? a : b;
  });

  // 診断結果を表示する

  // 診断結果を表示する
  const results = {
    YURIKA: {
      message: 'あなたの推しメンはYURIKA！明るい笑顔でみんなを虜に♡',
      image: 'yurika.png'
    },
    HIMARI: {
      message: 'あなたの推しメンはHIMARI！クールビューティな魅力たっぷり！',
      image: 'himari.png'
    },
    RIA: {
      message: 'あなたの推しメンはRIA！キラキラ輝く笑顔がたまらない！',
      image: 'ria.png'
    }
  };

  diagnosisResult.innerHTML = `
    <p>${results[winner].message}</p>
    <img
      src="${results[winner].image}"
      alt="${winner}の写真"
      class="diagnosis-member-image"
    >
  `;

});
