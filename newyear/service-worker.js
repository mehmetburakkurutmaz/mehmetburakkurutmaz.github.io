/* The page's service worker (written by tool/build_web.dart). */
const COI = true;
if (typeof window === 'undefined') {
  // Every file of this build but the page: its content hash.
  const FILES = {"assets/AssetManifest.bin":"00bf4d81725702d6","assets/AssetManifest.bin.json":"c1090b8703b679df","assets/FontManifest.json":"4f44929550d544ae","assets/NOTICES":"6b8c8c6a5a36b203","assets/assets/anim/birthday_banner.json":"e5dd3e8d5cc6021c","assets/assets/anim/broken_heart.json":"b0a63ee5be112e31","assets/assets/anim/trophy.json":"4728721dc078b2ea","assets/assets/anim/word_garden_intro.json":"fe17eefb2b3d18b1","assets/assets/dev/daisy_lives_tilt.json":"d61a42deadc7d604","assets/assets/dev/wordle_intro.json":"451348acc4af39b5","assets/assets/fonts/Bangers/bangerscyrillic.otf":"8ef70316ea4d7577","assets/assets/fonts/Bangers/generated/BangersTurkish.ttf":"8c2b614bc6738f1d","assets/assets/fonts/Caveat_Brush/CaveatBrush-Regular.ttf":"97f75a31e8fb0397","assets/assets/fonts/Cormorant_SC/CormorantSC-Bold.ttf":"b4dc3b7c41792756","assets/assets/fonts/DM_Serif_Display/DMSerifDisplay-Regular.ttf":"3cbd37a4f493b345","assets/assets/fonts/EB_Garamond/EBGaramond-MediumItalic.ttf":"fffe9183573543ba","assets/assets/fonts/Fraunces/Fraunces9pt-SemiBoldItalic.ttf":"766338466a1f5c8d","assets/assets/fonts/GameIcons/GameIcons.ttf":"acf938a67d2e70be","assets/assets/fonts/Marker_Felt/MarkerFelt-Regular.ttf":"8e925c188a1d700d","assets/assets/fonts/Marker_Felt/generated/MarkerFeltCap66.ttf":"3df7d76c8d92d114","assets/assets/fonts/Marker_Notes/MarkerNotes-Regular.ttf":"1aa637f529ba4f8d","assets/assets/fonts/Permanent_Marker/generated/PermanentMarkerTurkish.ttf":"e70a14447407ce76","assets/assets/fonts/Titan_One/TitanOne-Regular.ttf":"8878e0df81eadfaa","assets/assets/images/.DS_Store":"87e1fcea920c0116","assets/assets/images/flag_tr.png":"97b4861d17d1c4f9","assets/assets/images/flag_us.png":"1d5e7ed98ad2bdc1","assets/assets/images/menu-logo.png":"6f61f4694ba1d35e","assets/assets/music/a_horse_with_no_name.ogg":"aa29748921941725","assets/assets/music/adem_ile_havva.ogg":"9c241f304ab4416b","assets/assets/music/all_of_me.ogg":"c4fb22ac783243b8","assets/assets/music/auld_lang_syne.ogg":"ef66cd658bd73efc","assets/assets/music/bana_ellerini_ver.ogg":"ede35aee6bc49fa7","assets/assets/music/bella_ciao.ogg":"1d76dce731bbcc62","assets/assets/music/ben_seni_cok_sevdim.ogg":"b8908a1f00369f24","assets/assets/music/benimle_evlenir_misin.ogg":"d5a4fe91def40130","assets/assets/music/carol_of_the_bells.ogg":"40bdb78606adbc1f","assets/assets/music/cennet.ogg":"12b80054d62a8566","assets/assets/music/chubina.ogg":"df216867e14c26af","assets/assets/music/colder_heavens.ogg":"26869a03598dcf03","assets/assets/music/deck_the_halls.ogg":"d405b51c61c893b8","assets/assets/music/drama_koprusu.ogg":"3c95991e9956ad2d","assets/assets/music/drunken_sailor.ogg":"c1c73504dd925558","assets/assets/music/ebruli.ogg":"bc9cb247009704e0","assets/assets/music/etretat.ogg":"73c3901471affb17","assets/assets/music/eylul.ogg":"6babe602198f4cba","assets/assets/music/jingle_bells.ogg":"fef57037d3460077","assets/assets/music/joy_to_the_world.ogg":"1d31d381bb55dba6","assets/assets/music/lana.ogg":"5d9006558085ed37","assets/assets/music/love_her_for_we.ogg":"710571704fdccef4","assets/assets/music/o_christmas_tree.ogg":"a36bfbbf1f2810c1","assets/assets/music/qafe_khix.ogg":"c1521c56347b0d8e","assets/assets/music/seco_geliyor.ogg":"b896c6807e5d9df3","assets/assets/music/sen_bilmezsin.ogg":"54441b2e154d0d53","assets/assets/music/silasara.ogg":"55c346b90aeb9f61","assets/assets/music/silent_night.ogg":"c326394b76fa4a39","assets/assets/music/soundwaves_of_gold.ogg":"d4e4cdbdbd6a9110","assets/assets/music/sugar_plum_fairy.ogg":"faa5ddffc26bac14","assets/assets/music/uara_uda.ogg":"ef643f334ecff7b4","assets/assets/music/una_mattina.ogg":"ead88672af210f20","assets/assets/music/we_wish_you.ogg":"54ab194fde70ab1d","assets/assets/sfx/bankrupt.wav":"0046ede9b3418373","assets/assets/sfx/bid_coin.wav":"8385ad47e13560cb","assets/assets/sfx/button1.wav":"392879d9691f3a0b","assets/assets/sfx/button2.wav":"0e34b1af052497a9","assets/assets/sfx/clear.wav":"0f4d23ca814c29b5","assets/assets/sfx/click.wav":"29558d23c8b9fe39","assets/assets/sfx/clue_opens.wav":"43caca34b35b2f9e","assets/assets/sfx/curtain_closes.wav":"c12c5e4eab65d311","assets/assets/sfx/curtain_opens.wav":"bf330ececcb65351","assets/assets/sfx/daisy_tap.wav":"b8be8ff8eacc1667","assets/assets/sfx/delete.wav":"6cdc94ea33f4a1ec","assets/assets/sfx/erase.wav":"d96ff0386a1708c9","assets/assets/sfx/fireworks.wav":"1f0d959adb15a778","assets/assets/sfx/flip.wav":"c400b7b6a2e9addd","assets/assets/sfx/fresh_start.wav":"11dbe71600bf57b9","assets/assets/sfx/gavel.wav":"55cce95127af3443","assets/assets/sfx/hint.wav":"5aaa2e670e22147a","assets/assets/sfx/keyboard1.wav":"a3e5e68589a4610f","assets/assets/sfx/keyboard2.wav":"91dcbdefa8f86946","assets/assets/sfx/letter_absent.wav":"3765abc07381de5b","assets/assets/sfx/lost.wav":"cc5c3c1db9742dcb","assets/assets/sfx/off.wav":"3b17794992feae65","assets/assets/sfx/on.wav":"775dff0bae3df8c5","assets/assets/sfx/placement.wav":"97837b7dc1b24cd3","assets/assets/sfx/point_1.wav":"d14519ad90679c5c","assets/assets/sfx/point_2.wav":"bfd01b8789b1ff7b","assets/assets/sfx/point_3.wav":"d43bfa5a4b1b2db0","assets/assets/sfx/point_4.wav":"36c7dfc5bccd2cdd","assets/assets/sfx/point_5.wav":"e43ffaec3f718acc","assets/assets/sfx/point_6.wav":"7d4418c039cc80a2","assets/assets/sfx/point_7.wav":"ecd3ac79cacef878","assets/assets/sfx/point_8.wav":"936f97b24131f01b","assets/assets/sfx/points.wav":"32589c68c79f3d30","assets/assets/sfx/points_drop.wav":"417224d2a305429f","assets/assets/sfx/points_fly.wav":"5f7912bf25ad34c1","assets/assets/sfx/points_rise.wav":"6365e4863df72dfb","assets/assets/sfx/present.wav":"747d9c96f2371b91","assets/assets/sfx/refused.wav":"b9f384e2c8b90407","assets/assets/sfx/restore_1.wav":"e0566ce18f036cba","assets/assets/sfx/restore_2.wav":"e49a8631dbaa427b","assets/assets/sfx/restore_3.wav":"039fc83186dfe897","assets/assets/sfx/restore_4.wav":"349767d5e8bb00f9","assets/assets/sfx/restore_5.wav":"0424538a58d01135","assets/assets/sfx/revive.wav":"444d3badceecd615","assets/assets/sfx/round_won.wav":"aadd599f252eb650","assets/assets/sfx/select1.wav":"25c18cb6cec831a7","assets/assets/sfx/select2.wav":"a80174815960517d","assets/assets/sfx/sign_lowers.wav":"2ed4e3643052a051","assets/assets/sfx/snowball.wav":"140f5951adb2671c","assets/assets/sfx/spin.wav":"a6b0c1cfbfacd533","assets/assets/sfx/transition1.wav":"fccef08e5364032e","assets/assets/sfx/transition2.wav":"af07eb0f6ea82672","assets/assets/sfx/turn_santas.wav":"dfd918e7b1ac6fce","assets/assets/sfx/turn_snowmen.wav":"0c0d18d568c8bd60","assets/assets/sfx/water_drop.wav":"8d7f2b06cbcb3697","assets/assets/sfx/wheel_tick.wav":"d453c9785a325463","assets/assets/sfx/win1.wav":"06ada99a60dbefee","assets/assets/sfx/win2.wav":"b3268fb3b1c91f0e","assets/assets/sfx/winner.wav":"0e362ab049995327","assets/assets/sfx/wordle_hint.wav":"84837fe58aaa7215","assets/assets/sfx/wordle_next.wav":"a2ef19685daa7fe0","assets/assets/sfx/wrong.wav":"39d378891544134f","assets/assets/video/.DS_Store":"441d5e2ef84a297d","assets/fonts/MaterialIcons-Regular.otf":"ff14df5d2021085e","assets/packages/media_kit/assets/web/hls1.4.10.js":"e123b76a9c67dc48","assets/packages/wakelock_plus/assets/no_sleep.js":"e1bf515c0b86df8e","assets/shaders/ink_sparkle.frag":"3430f38b1a5d3417","assets/shaders/stretch_effect.frag":"f64a027f8c91b486","canvaskit/canvaskit.js":"296775ff2c0d547d","canvaskit/canvaskit.wasm":"c475ab61df516886","canvaskit/chromium/canvaskit.js":"26db6dbe333cde03","canvaskit/chromium/canvaskit.wasm":"db272ac007260075","canvaskit/skwasm.js":"a17759b3a08e30ed","canvaskit/skwasm.wasm":"96b1536a0573da0a","canvaskit/skwasm_heavy.js":"217cea58c318e42c","canvaskit/skwasm_heavy.wasm":"e9bfad6b5b2f6e4f","canvaskit/webparagraph/canvaskit.js":"a7a45a7ce1ffe130","canvaskit/webparagraph/canvaskit.wasm":"31b21ac267a1f32e","canvaskit/wimp.js":"018f47cf7f1c6031","canvaskit/wimp.wasm":"b951fe771cb4d9a6","favicon.png":"c5bc47d8a0d99570","flutter.js":"f663ab382296bda0","flutter.js.map":"992013681eef24ed","flutter_bootstrap.js":"7c8b1db6162f5030","icons/Icon-192.png":"a5e1eff05bf764a3","icons/Icon-512.png":"8cbac0f6cbbd6e15","icons/Icon-maskable-192.png":"a5e1eff05bf764a3","icons/Icon-maskable-512.png":"8cbac0f6cbbd6e15","main.dart.js":"706032ff5d0ee210","main.dart.mjs":"f41e8a3a3b77ea4f","main.dart.wasm":"2eaae343073fde62","manifest.json":"3584ad9bc88e2cb6","splash/img/branding-1x.png":"44560c220872ccf8","splash/img/branding-2x.png":"47cb72b911ed0cc2","splash/img/branding-3x.png":"e0997b2cf2cbec58","splash/img/branding-4x.png":"28fdb4fc4e31d50e","splash/img/branding-dark-1x.png":"44560c220872ccf8","splash/img/branding-dark-2x.png":"47cb72b911ed0cc2","splash/img/branding-dark-3x.png":"e0997b2cf2cbec58","splash/img/branding-dark-4x.png":"28fdb4fc4e31d50e","splash/img/scene.webp":"272e667688dac37b","version.json":"830e1f1a6cc704c5"};
  const CACHE = 'files';
  const scope = new URL(self.registration.scope);
  const keyOf = (path) => new URL(path + '?v=' + FILES[path], scope).href;

  self.addEventListener('install', () => self.skipWaiting());
  self.addEventListener('activate', (e) => e.waitUntil((async () => {
    await self.clients.claim();
    const current = new Set(Object.keys(FILES).map(keyOf));
    const cache = await caches.open(CACHE);
    for (const request of await cache.keys()) {
      if (request.url.startsWith(scope.href) && !current.has(request.url)) {
        await cache.delete(request);
      }
    }
  })()));

  self.addEventListener('fetch', (e) => {
    const r = e.request;
    if (r.cache === 'only-if-cached' && r.mode !== 'same-origin') return;
    // Media goes straight to the network: re-making a no-cors request drops
    // its Range header, and Safari plays <video> only from 206 range
    // responses. Same-origin media needs no headers to load under COEP.
    if (r.destination === 'video' || r.destination === 'audio' ||
        r.headers.has('range')) return;
    const url = new URL(r.url);
    const path = r.method === 'GET' && url.origin === scope.origin &&
        url.pathname.startsWith(scope.pathname)
      ? decodeURIComponent(url.pathname.slice(scope.pathname.length))
      : null;
    const kept = path !== null && Object.hasOwn(FILES, path);
    if (!kept && !COI) return;
    const request = r.mode === 'no-cors'
      ? new Request(r, { credentials: 'omit' })
      : r;
    e.respondWith((kept ? fromCache(e, path) : fetch(request))
      .then(isolate)
      .catch((err) => {
        console.error(err);
        return Response.error();
      }));
  });

  async function fromCache(e, path) {
    const cache = await caches.open(CACHE);
    const key = keyOf(path);
    const hit = await cache.match(key);
    if (hit) return hit;
    const res = await fetch(key, { cache: 'no-cache' });
    if (res.status === 200) e.waitUntil(cache.put(key, res.clone()));
    return res;
  }

  function isolate(res) {
    if (!COI || res.status === 0) return res;
    const headers = new Headers(res.headers);
    headers.set('Cross-Origin-Embedder-Policy', 'credentialless');
    headers.set('Cross-Origin-Opener-Policy', 'same-origin');
    headers.set('Cross-Origin-Resource-Policy', 'cross-origin');
    return new Response(res.body, {
      status: res.status, statusText: res.statusText, headers,
    });
  }
} else if (window.isSecureContext && 'serviceWorker' in navigator) {
  // A deploy's new worker taking over from the old one: this page came
  // from the old one's cache (the previous build), so it reloads once,
  // as the new build.
  if (navigator.serviceWorker.controller) {
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      window.location.reload();
    });
  }
  navigator.serviceWorker.register(document.currentScript.src).then((reg) => {
    // Isolation needs the worker in control of the page: reload once it is.
    if (!COI || window.crossOriginIsolated) return;
    if (reg.active && !navigator.serviceWorker.controller) {
      window.location.reload();
    } else {
      reg.addEventListener('updatefound', () => {
        reg.installing.addEventListener('statechange', (ev) => {
          if (ev.target.state === 'activated') window.location.reload();
        });
      });
    }
  });
}
