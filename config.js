// ============================================================================
//  Настройки приложения.
//
//  Основной адрес — прямой Supabase (быстро работает без VPN, когда Vercel
//  прокси тормозит), резервный — /_supabase на текущем домене.
// ============================================================================
(function () {
  var isLocal = typeof location === "undefined" ||
    /^(localhost|127\.0\.0\.1)$/i.test(location.hostname) ||
    location.protocol.indexOf("http") !== 0;

  window.BIO_CONFIG = {
    SUPABASE_URL: "https://awjpnqjtlszsvaeyfayx.supabase.co",
    PROXY_SUPABASE_URL: isLocal ? "" : (location.origin + "/_supabase"),
    SUPABASE_ANON_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF3anBucWp0bHN6c3ZhZXlmYXl4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTQwMzY5MjgsImV4cCI6MjEwOTYxMjkyOH0.kG19Du2tIkUIvXdPzC68ZnlpFFQ-Ab34Iqe65mVMDBU",
    BUCKET: "bio-photos",
    ADMIN_FUNCTION: "admin"
  };
})();
