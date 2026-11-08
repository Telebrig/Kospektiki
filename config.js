// ============================================================================
//  Настройки приложения.
//
//  Заполнены ключи Supabase — включён ОБЩИЙ режим: конспекты видят все,
//  у кого есть ссылка, править может только владелец пароля.
//
//  Пароль на редактирование задан в Supabase: Edge Functions → Secrets →
//  ADMIN_PASSWORD. В браузере он не хранится и в этот файл не вписывается.
//
//  ВАЖНО: сюда НЕЛЬЗЯ вставлять service_role ключ — он даёт полный доступ
//  к базе и не должен попадать в браузер.
// ============================================================================
window.BIO_CONFIG = {
  SUPABASE_URL: "https://awjpnqjtlszsvaeyfayx.supabase.co",
  SUPABASE_ANON_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF3anBucWp0bHN6c3ZhZXlmYXl4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTQwMzY5MjgsImV4cCI6MjEwOTYxMjkyOH0.kG19Du2tIkUIvXdPzC68ZnlpFFQ-Ab34Iqe65mVMDBU",
  BUCKET: "bio-photos",
  ADMIN_FUNCTION: "admin"
};