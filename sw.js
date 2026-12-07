// 社員用見積書アプリを PWA としてインストールできるようにするための最小限の service worker。
// キャッシュはしない(いつも最新の版をネットから読む)。.yquo の関連付けは manifest.webmanifest の file_handlers。
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));
