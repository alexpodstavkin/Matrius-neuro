import type { Metadata, Viewport } from 'next'
import Script from 'next/script'
import './globals.css'
import { UtmCapture } from '@/components/UtmCapture'

// В статической сборке пути к ассетам нужно префиксовать вручную.
const BASE = process.env.NEXT_PUBLIC_BASE_PATH || ''

const TITLE = 'Бесплатный урок-диагностика для детей 5–18 лет — Матриус'
const DESCRIPTION =
  'Узнайте сильные стороны ребёнка и точки его роста. Индивидуальная онлайн-диагностика по выбранному направлению и рекомендации педагога.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  icons: {
    icon: [{ url: `${BASE}/matrius-logo.png`, type: 'image/png', sizes: '128x128' }],
    apple: [{ url: `${BASE}/matrius-logo.png`, sizes: '128x128' }],
  },
  openGraph: { title: TITLE, description: DESCRIPTION, type: 'website', locale: 'ru_RU', siteName: 'Матриус' },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#385681',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <head>
        {/* Yandex.Metrika — id 98858030 */}
        <Script id="yandex-metrika" strategy="afterInteractive">
          {`
            (function(m,e,t,r,i,k,a){
              m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
              m[i].l=1*new Date();
              for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
              k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
            })(window, document, 'script', 'https://mc.yandex.ru/metrika/tag.js?id=98858030', 'ym');
            ym(98858030, 'init', {ssr:true, webvisor:true, clickmap:true, ecommerce:"dataLayer", referrer: document.referrer, url: location.href, accurateTrackBounce:true, trackLinks:true});
          `}
        </Script>

        {/* Top.Mail.Ru (ВК Пиксель) — id 3743427 */}
        <Script id="top-mailru-counter" strategy="afterInteractive">
          {`
            var _tmr = window._tmr || (window._tmr = []);
            _tmr.push({id: "3743427", type: "pageView", start: (new Date()).getTime()});
            (function (d, w, id) {
              if (d.getElementById(id)) return;
              var ts = d.createElement("script"); ts.type = "text/javascript"; ts.async = true; ts.id = id;
              ts.src = "https://top-fwz1.mail.ru/js/code.js";
              var f = function () {var s = d.getElementsByTagName("script")[0]; s.parentNode.insertBefore(ts, s);};
              if (w.opera == "[object Opera]") { d.addEventListener("DOMContentLoaded", f, false); } else { f(); }
            })(document, window, "tmr-code");
          `}
        </Script>
      </head>
      <body className="bg-white font-sans text-ink antialiased">
        <UtmCapture />
        {children}

        {/* Разметка строкой, чтобы React не загружал noscript-пиксели заранее. */}
        <noscript dangerouslySetInnerHTML={{ __html: `
          <div>
            <img src="https://mc.yandex.ru/watch/98858030" style="position:absolute;left:-9999px" alt="">
          </div>
          <div>
            <img src="https://top-fwz1.mail.ru/counter?id=3743427;js=na" style="position:absolute;left:-9999px" alt="Top.Mail.Ru">
          </div>
        ` }} />
      </body>
    </html>
  )
}
