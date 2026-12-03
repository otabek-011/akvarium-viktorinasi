# Akvarium viktorinasi

Maktab o‘quvchilari uchun ingliz tilidan jamoaviy viktorina. O‘yin brauzerda Vite, React va TypeScript bilan ishlaydi.

## Qanday o‘ynaladi?

1. Sozlamalarda ikki jamoaning nomini yozing.
2. Jamoalar navbat bilan suzayotgan 36 ta baliqdan birini tanlaydi. Telefonda **Baliqni raqamidan tanlash** tugmasidan foydalaning.
3. To‘g‘ri javob berilsa, baliq jamoa akvariumiga o‘tadi. Xato javobdan keyin u umumiy akvariumda qoladi.
4. Oxirgi baliq tutilganda, eng ko‘p baliq to‘plagan jamoa yutadi. Bir xil hisob durang bo‘ladi.

Har yangi o‘yinda savollar, javob variantlari va baliqlarning yo‘nalishlari aralashadi. Mashqlar so‘z boyligi va sodda grammatikani qamrab oladi.

## Mahalliy ishga tushirish

~~~sh
npm ci
npm run dev
~~~

`npm run build` saytda ishlatiladigan fayllarni `dist` papkasiga yig‘adi. Windows’da yig‘ilgan oflayn o‘yinni **Oynash.cmd** orqali ochish mumkin.

## Vercel

Vite presetidan foydalaning. Build buyrug‘i `npm run build`, chiqish papkasi `dist`.
