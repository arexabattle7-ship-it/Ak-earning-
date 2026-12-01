# AK ERNING setup (mobile se)
1. Firebase Console: project banao -> Authentication (Google ON) -> Firestore -> Blaze plan (Functions ke liye).
2. Project settings -> Web app -> config copy karke www/index.html aur www/admin.html me YOUR_* replace karo.
3. Firestore me `admins/<aapka-UID>` document banao: {active:true, role:"super"}. (UID = Authentication tab me.)
4. Firebase CLI/Cloud Shell: `firebase deploy --only firestore:rules,functions`
5. GitHub pe repo upload -> Actions -> Build APK -> artifact download.
6. admin.html ko Firebase Hosting pe deploy karo (sirf admin ke liye alag URL).
NOTE: APK me Google login ke liye Capacitor plugin `@capacitor-firebase/authentication` + google-services.json + SHA-1 chahiye (popup WebView me nahi chalta).
