const listeners=new Set();
export const history=[];
export function emit(event,detail={}){
 const payload={event,eventInfo:{eventName:event,timestamp:new Date().toISOString()},page:{pageName:location.hash.split('?')[0].replace(/^#\/?/,'')||'home',url:location.href},...detail};
 window.adobeDataLayer=window.adobeDataLayer||[];
 window.adobeDataLayer.push(payload);
 history.push(payload);if(history.length>250)history.shift();
 listeners.forEach(fn=>fn(payload));return payload;
}
export function subscribe(fn){listeners.add(fn);return()=>listeners.delete(fn)}
export function resetHistory(){history.length=0;listeners.forEach(fn=>fn(null))}
// Optional: install Adobe Client Data Layer separately before this app if using its event API.
