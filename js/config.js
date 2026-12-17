/* ==========================================================
   Veritabanı ayarları (Supabase)
   İletişim formundan gelen mesajlar bu projedeki "mesajlar"
   tablosuna kaydedilir. "publishable" anahtar herkese açık olacak
   şekilde tasarlanmıştır: ziyaretçiler yalnızca mesaj gönderebilir,
   mesajları okuyamaz (bkz. supabase/mesajlar.sql).
   Boş bırakılırsa form, e-posta uygulamasını açar.
   ========================================================== */
const SUPABASE_URL = "https://kfpijpdegnkovzwdclte.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_6IoViEvjY0qqJUSKx1s12Q_6xzeXP-S";
