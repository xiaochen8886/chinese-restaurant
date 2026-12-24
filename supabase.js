
(function () {
  const url = window.SUPABASE_URL;
  const key = window.SUPABASE_PUBLISHABLE_KEY;

  if (!url || !key) {
    console.error("Supabase 配置缺失");
    return;
  }

  const script = document.createElement("script");
  script.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";
  script.onload = function () {
    window.supabaseClient = window.supabase.createClient(url, key);
    console.log("Supabase 数据库连接初始化成功");
    window.dispatchEvent(new Event("supabase-ready"));
  };
  script.onerror = function () {
    console.error("Supabase SDK 加载失败");
  };
  document.head.appendChild(script);
})();
