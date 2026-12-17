importScripts("https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging-compat.js");

firebase.initializeApp({
apiKey: "AIzaSyCTHPCZVab-PHAPYkKss67kXgc5ddFG28s",
  authDomain: "pupikli.firebaseapp.com",
  databaseURL: "https://pupikli-default-rtdb.firebaseio.com",
  projectId: "pupikli",
  storageBucket: "pupikli.firebasestorage.app",
  messagingSenderId: "185648033452",
  appId: "1:185648033452:web:cbc0e66caae0cae3fe7909",
  measurementId: "G-EQT7VH5FGF"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
console.log("[SW] Фоновое Push-сообщение:", payload);
if (!payload.notification && payload.data) {
self.registration.showNotification(payload.data.title || "Новое уведомление", {
body: payload.data.body || "Пришёл Push от Firebase"
});
}
});

self.addEventListener("notificationclick", (event) => {
event.notification.close();
event.waitUntil(clients.openWindow("./push.html"));
});
