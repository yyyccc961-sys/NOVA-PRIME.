# NOVA PRIME

موقع تعريفي ثابت جاهز للنشر على GitHub Pages، بدون React أو أوامر بناء حتى نتجنب أخطاء `index.html` و`npm ci`.

## رفع الملفات
ارفع محتويات هذا المجلد مباشرة إلى جذر المستودع، ويجب أن يكون `index.html` ظاهراً بجانب `admin.html` و`404.html`.

## GitHub Pages
من Settings → Pages اختر Deploy from a branch ثم `main` و`/ (root)` ثم Save.

رابط الموقع سيكون:
`https://USERNAME.github.io/REPOSITORY/`

## ربط Supabase
1. أنشئ مشروع Supabase.
2. افتح SQL Editor ونفذ `supabase/schema.sql`.
3. انسخ Project URL و anon/publishable key إلى `assets/config.js`.
4. أنشئ مستخدم المدير من Authentication → Users.
5. لا تضع Service Role Key داخل ملفات الموقع.

ملاحظة: تسجيل دخول لوحة الإدارة يعمل بعد إعداد Supabase. إدارة محتوى كاملة (إضافة وتعديل المشاريع والخدمات من اللوحة) تحتاج مرحلة برمجية تالية. نموذج التواصل يخزن الرسائل بعد تنفيذ SQL وضبط الإعدادات.
