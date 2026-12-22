মেঘপরী ও মেঘবালক — Vercel Deploy নির্দেশনা

১) এই ফোল্ডারের সব ফাইল GitHub repository-র root-এ আপলোড করবে। index.html, api/ এবং assets/ একই root-এ থাকবে।
২) GitHub repository অবশ্যই PRIVATE করবে, কারণ API-তে সম্পূর্ণ উপন্যাসের source code রাখা আছে।
৩) Vercel-এ repository Import করো। Framework Preset: Other; Root Directory: ./; Build Command ফাঁকা; Output Directory ফাঁকা/ডিফল্ট।
৪) Vercel Project → Settings → Environment Variables-এ যোগ করো:
   BOOK_PASSWORD = tanjina
   SESSION_SECRET = অন্তত ৩২ অক্ষরের একটি এলোমেলো গোপন string (নিজে তৈরি করবে; কাউকে দেবে না)।
৫) Environment Variables যোগ করে Redeploy করো।
৬) Deploy শেষে তোমার Vercel URL খুলে password tanjina দিয়ে পরীক্ষা করো।

নিরাপত্তা:
- পাসওয়ার্ড API-তে যাচাই হয়; উপন্যাসের লেখা protected API ছাড়া পাঠানো হয় না।
- Session token ১২ ঘণ্টা পরে expire হয়।
- GitHub repository Public রেখো না। Public repo হলে story source code সবাই দেখতে পারবে।
- Password এবং SESSION_SECRET কখনো GitHub-এ লিখবে না।
- এটি ব্যক্তিগত শেয়ারিংয়ের জন্য উপযোগী; অত্যন্ত সংবেদনশীল তথ্যের জন্য dedicated authentication service ব্যবহার করো।
