// Client key của ứng dụng TikTok (không phải bí mật). Điền vào đây để bật nút.
var TIKTOK_CLIENT_KEY = "";
(function(){
  var btn = document.getElementById('tt-connect');
  if (!btn) return;
  if (!TIKTOK_CLIENT_KEY) { btn.setAttribute('aria-disabled','true'); btn.classList.add('off'); btn.removeAttribute('href'); return; }
  var a = new Uint8Array(12); crypto.getRandomValues(a);
  var state = Array.from(a, function(b){return ('0'+b.toString(16)).slice(-2);}).join('');
  var q = new URLSearchParams({client_key: TIKTOK_CLIENT_KEY, response_type: 'code',
    scope: 'user.info.basic,video.publish',
    redirect_uri: 'https://quochuy100422-maker.github.io/tiktok-callback/', state: state, disable_auto_auth: '1'});
  btn.href = 'https://www.tiktok.com/v2/auth/authorize/?' + q.toString();
})();
