// 主题管理：暗色/浅色模式切换 + 持久化

const THEME_KEY = "maix_converter:theme";

type Theme = "light" | "dark";

export function initTheme(): void {
  const toggle = document.getElementById("themeToggle");
  if (!toggle) return;

  // 加载已保存的主题，或跟随系统偏好
  const saved = localStorage.getItem(THEME_KEY) as Theme | null;
  const prefersDark = window.matchMedia?.("(prefers-color-scheme: dark)").matches;
  const initial: Theme = saved || (prefersDark ? "dark" : "light");
  applyTheme(initial);

  toggle.addEventListener("click", () => {
    const current = document.documentElement.dataset.theme as Theme;
    const next: Theme = current === "dark" ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem(THEME_KEY, next);
  });
}

function applyTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme;
}
