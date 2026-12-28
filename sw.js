self.addEventListener('push', function(e){
  var d = {title:'O Mordomo', body:'Majestade, tenho novidades pra você.', url:'./'};
  try{ if(e.data){ var j = e.data.json(); for(var k in j) d[k] = j[k]; } }catch(_){}
  e.waitUntil(self.registration.showNotification(d.title, {body: d.body, data: {url: d.url}}));
});
self.addEventListener('notificationclick', function(e){
  e.notification.close();
  var u = (e.notification.data && e.notification.data.url) || './';
  e.waitUntil(clients.openWindow(u));
});
