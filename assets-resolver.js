/* Resolver dos assets base64 (GitHub Pages texto): Blob URLs, sem data-URI de audio. */
(function(){
  var MIME={webp:'image/webp',png:'image/png',mp3:'audio/mpeg',jpg:'image/jpeg'};
  var cache={};
  window.toalhinhaAsset=function(path){
    if(cache[path])return cache[path];
    var b64=(window.__TOALHINHA_ASSETS__||{})[path];
    if(!b64)return path;
    var bin=atob(b64), bytes=new Uint8Array(bin.length);
    for(var i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);
    var ext=path.split('.').pop().toLowerCase();
    var url=URL.createObjectURL(new Blob([bytes],{type:MIME[ext]||'application/octet-stream'}));
    cache[path]=url;return url;
  };
  function fix(){
    document.querySelectorAll('img[src]').forEach(function(im){
      var s=im.getAttribute('src');
      if(s&&s.indexOf('blob:')!==0&&s.indexOf('data:')!==0)im.src=window.toalhinhaAsset(s);
    });
    for(var i=0;i<document.styleSheets.length;i++){
      var rules;try{rules=document.styleSheets[i].cssRules;}catch(e){continue;}
      for(var j=0;j<rules.length;j++){
        var r=rules[j];if(!r.style)continue;
        var v=r.style.backgroundImage;
        if(v&&v.indexOf('url(')>=0&&v.indexOf('blob:')<0){
          r.style.backgroundImage=v.replace(/url\(['"]?([^'")]+)['"]?\)/g,function(m,p){
            return 'url("'+window.toalhinhaAsset(p)+'")';});
        }
      }
    }
  }
  fix();
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fix);
})();
