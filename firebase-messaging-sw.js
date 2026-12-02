importScripts("https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js","https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js");
firebase.initializeApp({apiKey:"AIzaSyCJNqk-I3sUUQD7JE-n4ewqIzkAfHhxZB0",authDomain:"rbm-connect.firebaseapp.com",projectId:"rbm-connect",storageBucket:"rbm-connect.firebasestorage.app",messagingSenderId:"124756013988",appId:"1:124756013988:web:a7d7e098bc688feac94731"});
const m=firebase.messaging();
m.onBackgroundMessage(p=>{const d=p.data||{};self.registration.showNotification(d.title||"RBM Connect",{body:d.body||"",icon:"/icons/icon-192.png",badge:"/icons/icon-192.png",tag:d.chat||"rbm",vibrate:[120,60,120]})});
self.addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(l=>l.length?l[0].focus():clients.openWindow("/")))});
