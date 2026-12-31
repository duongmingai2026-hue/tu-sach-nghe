// Giữ trang, danh sách sách, lời và bìa trên máy để mở app khi không có mạng.
// File tiếng do trang tự cất (IndexedDB), nên ở đây bỏ qua.
const KHO='tu-sach-nghe-563f67087f',FILES=["./", "font/font.css", "font/f0.woff2", "font/f1.woff2", "font/f2.woff2", "font/f3.woff2", "font/f4.woff2", "font/f5.woff2", "font/f6.woff2", "font/f7.woff2", "font/f8.woff2", "font/f9.woff2", "font/f10.woff2", "font/f11.woff2", "font/f12.woff2", "font/f13.woff2", "font/f14.woff2", "manifest.json", "icon.png", "books/index.json", "books/ga-nghien-giay/book.json", "books/ga-nghien-giay/bia.svg", "books/khong-bao-gio-la-that-bai/book.json", "books/khong-bao-gio-la-that-bai/bia.svg", "books/tu-truyen-andrew-carnegie/book.json", "books/tu-truyen-andrew-carnegie/bia.svg", "books/men-and-rubber/book.json", "books/men-and-rubber/bia.svg", "books/my-inventions/book.json", "books/my-inventions/bia.svg", "books/sakichi-toyoda-va-toyota/book.json", "books/sakichi-toyoda-va-toyota/bia.svg", "books/my-life-and-work/book.json", "books/my-life-and-work/bia.svg"];
self.addEventListener('install',e=>e.waitUntil(caches.open(KHO).then(c=>c.addAll(FILES.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('tu-sach-nghe-')&&x!==KHO).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Có sẵn trong máy thì dùng ngay; bản mới tới cùng sw.js mới, vì tên KHO đổi theo nội dung.
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.includes('.mp3'))return;
  e.respondWith(caches.open(KHO).then(async c=>await c.match(e.request,{ignoreSearch:true})||(e.request.mode==='navigate'&&await c.match('./'))||fetch(e.request)));
});
