
الراقي لجميع المنتجات — مشروع قابل للنشر (تحسين احترافي)
======================================================

هذا المشروع مُجهز ليعمل على Next.js (app router). 
يحتوي نسخة واجهة بسيطة ومقروءة بالعربي، مع أصول الشعار والصور.

ملفات هامة:
- package.json
- next.config.js
- app/page.jsx
- components/ProductCard.jsx
- public/assets/*

# كيفية النشر إلى GitHub وCloudflare Pages (خطوات سهلة):
1) فك الضغط عن هذا المشروع محليًا ثم افتح Terminal في مجلد المشروع.
2) قم بتثبيت الحزم:
   npm install
3) أنشئ مستودع Git محليًا أو اربطه بمستودع GitHub الذي أنشأته:
   git init
   git add .
   git commit -m "Initial alraqi store commit"
   git remote add origin https://github.com/hosham16654-ops/alraqi.git
   git branch -M main
   git push -u origin main
   (ستحتاج لتسجيل الدخول أو إعداد token حسب GitHub)
4) ربط Cloudflare Pages:
   - ادخل dashboard.cloudflare.com → Pages → Create project
   - اختر المستودع 'alraqi' ثم خصائص البناء:
     Framework: Next.js
     Build command: npm run build
     Build output directory: .next
   - اضغط Deploy وسيتم نشر الموقع.
