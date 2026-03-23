/* ドロワー開閉（JavaScript）
 ************************************/

/* idがjs-drawer-iconの要素のオブジェクトを定数に格納 */
const drawerIcon = document.querySelector("#js-drawer-icon");

/* idがjs-drawer-contentの要素のオブジェクトを定数に格納 */
const drawerContent = document.querySelector("#js-drawer-content");

/* idがjs-drawer-menuの要素のオブジェクトを定数に格納  */
const drawerMenu = document.querySelector("#js-drawer-menu");

if (drawerIcon) {
  /* エラー処理（drawerIconが定義されているときのみ実行） */

  /* ドロワーアイコンクリック時 */
  drawerIcon.addEventListener("click", function (e) {
    e.preventDefault(); /* 標準の動作を停止（aタグなので、この場合はリンク遷移） */

    /* idが js-drawer-icon の要素に対して、is-checked クラスを付けたり外したり切り替える */
    drawerIcon.classList.toggle("is-checked");

    /* idが "#js-drawer-content" の要素に対して、is-checked クラスを付けたり外したり切り替える */
    drawerContent.classList.toggle("is-checked");

    /* idが "#js-drawer-menu" の要素に対して、is-checked クラスを付けたり外したり切り替える */
    drawerMenu.classList.toggle("is-checked");

    /* bodyに対して、is-fixed クラス（スクロール禁止）を付けたり外したり切り替える */
    $("body").toggleClass("is-fixed");
  });

  /* ドロワー内リンクのクリック時 */
  drawerContent.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", function (e) {
      console.log("clicked");
      e.preventDefault(); /* 標準の動作を停止（aタグなので、この場合はリンク遷移） */

      /* bodyに対して、is-fixed クラス（スクロール禁止）を付けたり外したり切り替える */
      $("body").toggleClass("is-fixed");

      /* idが js-drawer-icon の要素に対して、is-checked クラスを付けたり外したり切り替える */
      drawerIcon.classList.toggle("is-checked");

      /* idが "#js-drawer-content" の要素に対して、is-checked クラスを付けたり外したり切り替える */
      drawerContent.classList.toggle("is-checked");

      /* idが "#js-drawer-menu" の要素に対して、is-checked クラスを付けたり外したり切り替える */
      drawerMenu.classList.toggle("is-checked");
    });
  });
}

/* Swiper(About)
 ************************************/
/* Initialize Swiper */
const aboutswiper = new Swiper("#js-about__gallery-swiper", {
  loop: true, // ループ有効
  slidesPerView: "auto", // CSSで指定した幅を採用
  spaceBetween: 10, // スライド間隔
  speed: 2500, // 1周する時間
  autoplay: {
    delay: 0, // 途切れなくループ
    disableOnInteraction: false, // ユーザー操作されても自動再生を停めない
  },

  breakpoints: {
    // ：PC幅の場合
    1000: {
      spaceBetween: 20,
    },
  },
});

/* Swiper(Spots)
 ************************************/
/* Initialize Swiper */
const spotsSwiper = new Swiper("#js-spots__gallery-swiper", {
  // Optional parameters
  loop: true,
  slidesPerView: 1.527, // 一度に表示する枚数
  spaceBetween: 16, // スライド間の距離
  centeredSlides: true, // アクティブなスライドを中央にする

  // If we need pagination
  pagination: {
    el: ".swiper-pagination",
  },

  // Navigation arrows
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },

  // And if we need scrollbar
  scrollbar: {
    el: ".swiper-scrollbar",
  },

  breakpoints: {
    // 550px - 999px
    550: {
      slidesPerView: 2.1, // 一度に表示する枚数
      spaceBetween: 32, // スライド間の距離
    },

    // 1000px - 1399px
    1000: {
      slidesPerView: 2.2, // 一度に表示する枚数
      spaceBetween: 32, // スライド間の距離
      centeredSlides: false, // スライド中央表示解除
    },

    // 1400px以上
    1400: {
      slidesPerView: 3.22, // 一度に表示する枚数
      spaceBetween: 32, // スライド間の距離
      centeredSlides: false, // スライド中央表示解除
    },
  },
});

/* modal(javaScript)
 ************************************/
/* モーダルを開くクラスを持つHTML要素をすべて取得 */
const modalOpenItems = document.querySelectorAll(".js-prizes-modal-open");
/* モーダル自体のクラスを持つHTML要素をすべて取得 */
const modals = document.querySelectorAll(".js-prizes-modal");
/* モーダルを閉じるクラスを持つHTML要素をすべて取得 */
const modalCloseItems = document.querySelectorAll(".js-prizes-modal-close");

/* モーダルを開くクラスごとにイベントを設定 */
modalOpenItems.forEach((openBtn, index) => {
  /* openBtn: モーダルを開くHTML要素 index:0番目から、クラスがあるだけ繰り返し */

  const modal = modals[index]; // 対応するモーダルを取得

  /* モーダルを開くHTML要素がクリックされたとき */
  openBtn.addEventListener("click", (e) => {
    e.preventDefault();

    /* モーダルがある場合は開く */
    if (modal) {
      modal.showModal();
      document.body.classList.add("no-scroll");
    }
  });
});

/* モーダルを閉じるクラスごとにイベント設定 */
modalCloseItems.forEach((closeBtn) => {
  /* モーダルを閉じるHTML要素がクリックされたとき */
  closeBtn.addEventListener("click", (e) => {
    e.preventDefault();

    /* closeBtnから一番近いjs-prizes-modalクラスを親方向（親、祖父・・）に探していき、一致したHTML要素を返す */
    const modal = closeBtn.closest(".js-prizes-modal");

    /* あった場合は閉じる */
    if (modal) {
      modal.close();
      document.body.classList.remove("no-scroll");
    }
  });
});

// レスポンシブの特定幅未満のviewport画面幅を固定
const minWidth = 375;

!(function () {
  const viewport = document.querySelector('meta[name="viewport"]');
  function switchViewport() {
    const value =
      window.outerWidth > minWidth
        ? "width=device-width,initial-scale=1"
        : `width=${minWidth}`;
    if (viewport.getAttribute("content") !== value) {
      viewport.setAttribute("content", value);
    }
  }
  addEventListener("resize", switchViewport, false);
  switchViewport();
})();

/* QAセクション アコーディオン
 ************************************/
jQuery(".js-accordion").on("click", function (e) {
  e.preventDefault(); /* ブラウザ標準の動きを無効化 */

  /* 開いているとき（is-openクラスを持っているとき） */
  if (jQuery(this).parent().hasClass("is-open")) {
    /* is-openクラスを取り除き、閉じた状態にする */
    jQuery(this).parent().removeClass("is-open");
  } else {
    /* 閉じているとき（is-openクラスを持っていないとき） */
    /* is-openクラスを付与して開いた状態にする */
    jQuery(this).parent().addClass("is-open");
  }
});

/* Contact お問い合わせ内容異常状態管理
 ************************************/
const select = document.querySelector(".form-select");

let touched = false;

select.addEventListener("change", () => {
  touched = true;

  if (touched && select.value === "") {
    select.classList.add("is-error");
  } else {
    select.classList.remove("is-error");
  }
});

/* Contact 送信ボタン時異常状態管理
 ************************************/
const form = document.querySelector(".contact__form");
const submitButton = form.querySelector('input[type="submit"]');

submitButton.addEventListener("click", () => {
  form.classList.add("submitted");
});

/* Contact 送信成功時のアラート表示
 ************************************/
form.addEventListener("submit", function (e) {
  // バリデーションチェック
  console.log("submit");
  if (!form.checkValidity()) {
    // NG → 何もしない（ブラウザのエラー表示に任せる）
    return;
  }

  // OKのときだけ
  e.preventDefault(); // デモなら遷移止める
  alert("送信成功！");
});

/* スムーススクロール
 ************************************/
/* href が # で始まる aタグを全部取得 */
/* 取得したリンクを1つずつ処理 */
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  /* リンククリック時 */
  link.addEventListener("click", function (e) {
    /* ブラウザ標準の遷移を停止 */
    e.preventDefault();

    /* クリックされたリンクの href を取得 */
    const id = this.getAttribute("href");

    /* #about → id="about" の要素を取得 */
    const target = document.querySelector(id);

    /* 対象が存在しなければ処理を止める */
    if (!target) return;

    /* その要素が見える位置までスクロールする */
    target.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  });
});

/* PAGETOPボタンのPC時表示制御
 ************************************/
/* 「トップへ戻る」ボタンのオブジェクト取得 */
const pageTop = document.querySelector("#js-pagetop");

/* スクロールを検知したら */
window.addEventListener("scroll", function (e) {
  /* トップから100pxスクロールされたら */
  if (300 < window.scrollY) {
    /* 「トップへ戻る」ボタンにis-showクラス追加 */
    pageTop.classList.add("is-show");
  } else {
    /* 「トップへ戻る」ボタンからis-showクラス削除 */
    pageTop.classList.remove("is-show");
  }
});
