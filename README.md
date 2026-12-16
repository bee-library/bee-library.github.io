# مكتبة بي · Bee's Library

تطبيق ويب (PWA) لحكايات كتب التلوين: شغال أوفلاين، بيتثبت على الشاشة الرئيسية، مفيش حسابات ولا إعلانات.
A web app (PWA) for the colouring-book stories: works offline, installs to the home screen, no accounts, no ads.

## تعديل الكلام / editing the words
كل الكلام في `content.js`، عربي وإنجليزي جنب بعض. العربي هو الأصل. عدّل وارفع الملف — مفيش أي خطوة تانية.
All the words are in `content.js`, Arabic and English side by side. Edit it and upload the file. Nothing else needed.

## إضافة الفيديو / adding the finished video
حط الملف باسم `media/story.mp4` وارفعه. المشغّل بيحوّل للفيديو لوحده، مفيش كود يتغير.
Put the finished video at `media/story.mp4` and upload it. The player switches to it by itself.

## إضافة كتاب أو حكاية / adding a book or a story
زوّد عنصر في `books` (أو في `stories`) جوه `content.js` بنفس الشكل. مفيش كود بيتغير.
Add an entry to `books` (or to `stories`) in `content.js`, same shape as the others.

## الصور / pictures
حط الصورة في `assets/` واكتب اسمها في `cover` أو في `pages`. مقاس ٩:١٦ أحسن حاجة.
Put the picture in `assets/` and use its name in `cover` or `pages`. 9:16 is the best size.

## build.mjs
اختياري: بيجدّد قائمة الملفات اللي بتتخزن أوفلاين. شغّله لو زوّدت صور أو ملفات جديدة.
Optional: it refreshes the offline file list. Run it after adding new pictures or files: `node build.mjs`
