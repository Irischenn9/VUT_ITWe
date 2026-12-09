// 取得 HTML 裡的選單按鈕與主要導覽列
const menu = document.querySelector(".menu");
const navigation = document.querySelector("#primary");

// 使用與 CSS 相同的斷點，判斷視窗寬度是否為 1000px 以下
const compact = window.matchMedia("(max-width: 1000px)");

function setMenu(open) {
  // open 為 true 時加上 .open，為 false 時移除，讓 CSS 控制導覽列的顯示
  navigation.classList.toggle("open", open);

  // 同步更新按鈕的 aria-expanded，讓輔助技術知道選單已展開或收合
  menu.setAttribute("aria-expanded", String(open));
}

function syncLayout() {
  // 窄版顯示選單按鈕，寬版隱藏選單按鈕
  menu.hidden = !compact.matches;

  // 初始化或跨過斷點時，重設選單為收合狀態
  setMenu(false);
}

// 在 <html> 加上 .js，讓 CSS 能套用需要 JavaScript 的窄版選單樣式
document.documentElement.classList.add("js");

// 網頁載入後，依照目前的視窗寬度設定版面
syncLayout();

// 只有視窗寬度跨過 1000px 斷點時，才重新同步版面
compact.addEventListener("change", syncLayout);

// 點擊按鈕時，若選單目前收合就展開，若已展開就收合
menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") === "false"));

// 選單展開時，按 Escape 可收合選單，並把鍵盤焦點移回按鈕
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menu.focus();
  }
});