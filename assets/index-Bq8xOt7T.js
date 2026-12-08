var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(var c=r(i),l=0,u=c.length,d;l<u;l++)d=c[l],!a.call(e,d)&&d!==o&&t(e,d,{get:(e=>i[e]).bind(null,d),enumerable:!(s=n(i,d))||s.enumerable});return e},c=(n,r,o)=>(o=n==null?{}:e(i(n)),s(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var l=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator;function h(e){return typeof e!=`object`||!e?null:(e=m&&e[m]||e[`@@iterator`],typeof e==`function`?e:null)}var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_=Object.assign,v={};function y(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}y.prototype.isReactComponent={},y.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},y.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function b(){}b.prototype=y.prototype;function ee(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}var te=ee.prototype=new b;te.constructor=ee,_(te,y.prototype),te.isPureReactComponent=!0;var ne=Array.isArray;function re(){}var x={H:null,A:null,T:null,S:null},ie=Object.prototype.hasOwnProperty;function S(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function ae(e,t){return S(e.type,t,e.props)}function C(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function w(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var oe=/\/+/g;function se(e,t){return typeof e==`object`&&e&&e.key!=null?w(``+e.key):t.toString(36)}function ce(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(re,re):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function le(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,le(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+se(e,0):a,ne(o)?(i=``,c!=null&&(i=c.replace(oe,`$&/`)+`/`),le(o,r,i,``,function(e){return e})):o!=null&&(C(o)&&(o=ae(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(oe,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(ne(e))for(var u=0;u<e.length;u++)a=e[u],s=l+se(a,u),c+=le(a,r,i,s,o);else if(u=h(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+se(a,u++),c+=le(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return le(ce(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function T(e,t,n){if(e==null)return e;var r=[],i=0;return le(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function ue(e){if(e._status===-1){var t=e._result,n=t();n.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t,n.status===void 0&&(n.status=`fulfilled`,n.value=t))},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t,n.status===void 0&&(n.status=`rejected`,n.reason=t))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var de=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function fe(e){var t=x.T,n={};n.types=t===null?null:t.types,x.T=n;try{var r=e(),i=x.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(re,de)}catch(e){de(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),x.T=t}}function pe(e){var t=x.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else fe(pe.bind(null,e))}var me={map:T,forEach:function(e,t,n){T(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return T(e,function(){t++}),t},toArray:function(e){return T(e,function(e){return e})||[]},only:function(e){if(!C(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=me,e.Component=y,e.Fragment=r,e.Profiler=a,e.PureComponent=ee,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=x,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return x.H.useMemoCache(e)}},e.addTransitionType=pe,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=_({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!ie.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return S(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)ie.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return S(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=C,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:ue}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=fe,e.unstable_useCacheRefresh=function(){return x.H.useCacheRefresh()},e.use=function(e){return x.H.use(e)},e.useActionState=function(e,t,n){return x.H.useActionState(e,t,n)},e.useCallback=function(e,t){return x.H.useCallback(e,t)},e.useContext=function(e){return x.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return x.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return x.H.useEffect(e,t)},e.useEffectEvent=function(e){return x.H.useEffectEvent(e)},e.useId=function(){return x.H.useId()},e.useImperativeHandle=function(e,t,n){return x.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return x.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return x.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return x.H.useMemo(e,t)},e.useOptimistic=function(e,t){return x.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return x.H.useReducer(e,t,n)},e.useRef=function(e){return x.H.useRef(e)},e.useState=function(e){return x.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return x.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return x.H.useTransition()},e.version=`19.3.0`})),u=o(((e,t)=>{t.exports=l()})),d=o((e=>{function t(e,t){var n=e.length;e.push(t);a:for(;0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break a}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;a:for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break a}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function ee(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,te||(te=!0,ae());else{var t=n(l);t!==null&&oe(ee,t.startTime-e)}}}var te=!1,ne=-1,re=5,x=-1;function ie(){return g?!0:!(e.unstable_now()-x<re)}function S(){if(g=!1,te){var t=e.unstable_now();x=t;var i=!0;try{a:{m=!1,h&&(h=!1,v(ne),ne=-1),p=!0;var a=f;try{b:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&ie());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break b}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&oe(ee,u.startTime-t),i=!1}}break a}finally{d=null,f=a,p=!1}i=void 0}}finally{i?ae():te=!1}}}var ae;if(typeof y==`function`)ae=function(){y(S)};else if(typeof MessageChannel<`u`){var C=new MessageChannel,w=C.port2;C.port1.onmessage=S,ae=function(){w.postMessage(null)}}else ae=function(){_(S,0)};function oe(t,n){ne=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):re=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(ne),ne=-1):h=!0,oe(ee,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,te||(te=!0,ae()))),r},e.unstable_shouldYield=ie,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),f=o(((e,t)=>{t.exports=d()})),p=o((e=>{var t=u();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`),o=Symbol.for(`react.recoverable`),s=Symbol.for(`react.optimistic_key`);function c(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:r===s?s:``+r,children:e,containerInfo:t,implementation:n}}var l=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.browser=function(e){return{$$typeof:o,_reason:e}},e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return c(e,t,null,r)},e.flushSync=function(e){var t=l.T,n=i.p;try{if(l.T=null,i.p=2,e)return e()}finally{l.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=d(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??i.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=d(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else i.d.m(e)}},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return l.H.useFormState(e,t,n)},e.useFormStatus=function(){return l.H.useHostTransitionStatus()},e.version=`19.3.0`})),m=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=p()})),h=o((e=>{var t=f(),n=u(),r=m();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function o(e){for(var t=e,n=t;n&&!n.alternate;)t=n,t.flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function s(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function c(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function l(e){if(o(e)!==e)throw Error(i(188))}function d(e){var t=e.alternate;if(!t){if(t=o(e),t===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return l(a),e;if(s===r)return l(a),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=a,r=s;else{for(var c=!1,u=a.child;u;){if(u===n){c=!0,n=a,r=s;break}if(u===r){c=!0,r=a,n=s;break}u=u.sibling}if(!c){for(u=s.child;u;){if(u===n){c=!0,n=s,r=a;break}if(u===r){c=!0,r=s,n=a;break}u=u.sibling}if(!c)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function p(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=p(e),t!==null)return t;e=e.sibling}return null}function h(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&h(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function g(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function _(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function v(e){var t=[null,null],n=g(e);return n===null||y(t,e,n.child,{foundSelf:!1}),t}function y(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&y(e,t,n.child,r))return!0;n=n.sibling}return!1}function b(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(i(559))}}var ee=null,te=null;function ne(e,t,n){return e===n||e===t&&(ee=e,!0)}function re(e,t,n){return e===n?(te=e,!1):e===t&&(te!==null&&(ee=e),!0)}function x(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function ie(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var S=Object.assign,ae=Symbol.for(`react.element`),C=Symbol.for(`react.transitional.element`),w=Symbol.for(`react.portal`),oe=Symbol.for(`react.fragment`),se=Symbol.for(`react.strict_mode`),ce=Symbol.for(`react.profiler`),le=Symbol.for(`react.consumer`),T=Symbol.for(`react.context`),ue=Symbol.for(`react.forward_ref`),de=Symbol.for(`react.suspense`),fe=Symbol.for(`react.suspense_list`),pe=Symbol.for(`react.memo`),me=Symbol.for(`react.lazy`),he=Symbol.for(`react.activity`),ge=Symbol.for(`react.legacy_hidden`),_e=Symbol.for(`react.memo_cache_sentinel`),ve=Symbol.for(`react.view_transition`),ye=Symbol.for(`react.recoverable`),be=Symbol.iterator;function xe(e){return typeof e!=`object`||!e?null:(e=be&&e[be]||e[`@@iterator`],typeof e==`function`?e:null)}var Se=Symbol.for(`react.client.reference`);function Ce(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===Se?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case oe:return`Fragment`;case ce:return`Profiler`;case se:return`StrictMode`;case de:return`Suspense`;case fe:return`SuspenseList`;case he:return`Activity`;case ve:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case w:return`Portal`;case T:return e.displayName||`Context`;case le:return(e._context.displayName||`Context`)+`.Consumer`;case ue:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`),e;case pe:return t=e.displayName||null,t===null?Ce(e.type)||`Memo`:t;case me:t=e._payload,e=e._init;try{return Ce(e(t))}catch{}}return null}var we=Array.isArray,E=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,D=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Te={pending:!1,data:null,method:null,action:null},Ee=[],De=-1;function Oe(e){return{current:e}}function ke(e){0>De||(e.current=Ee[De],Ee[De]=null,De--)}function O(e,t){De++,Ee[De]=e.current,e.current=t}var Ae=Oe(null),je=Oe(null),Me=Oe(null),Ne=Oe(null);function Pe(e,t){switch(O(Me,t),O(je,e),O(Ae,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?up(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=up(t),e=dp(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}ke(Ae),O(Ae,e)}function Fe(){ke(Ae),ke(je),ke(Me)}function Ie(e){var t=e.memoizedState;t!==null&&(sh._currentValue=t.memoizedState,O(Ne,e)),t=Ae.current;var n=dp(t,e.type);t!==n&&(O(je,e),O(Ae,n))}function Le(e){je.current===e&&(ke(Ae),ke(je)),Ne.current===e&&(ke(Ne),sh._currentValue=Te)}var Re,ze;function Be(e){if(Re===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);Re=t&&t[1]||``,ze=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+Re+e+ze}var Ve=!1;function He(e,t){if(!e||Ve)return``;Ve=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{Ve=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?Be(n):``}function Ue(e,t){switch(e.tag){case 26:case 27:case 5:return Be(e.type);case 16:return Be(`Lazy`);case 13:return e.child!==t&&t!==null?Be(`Suspense Fallback`):Be(`Suspense`);case 19:return Be(`SuspenseList`);case 0:case 15:return He(e.type,!1);case 11:return He(e.type.render,!1);case 1:return He(e.type,!0);case 31:return Be(`Activity`);case 30:return Be(`ViewTransition`);default:return``}}function We(e){try{var t=``,n=null;do t+=Ue(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var Ge=Object.prototype.hasOwnProperty,Ke=t.unstable_scheduleCallback,qe=t.unstable_cancelCallback,Je=t.unstable_shouldYield,Ye=t.unstable_requestPaint,Xe=t.unstable_now,Ze=t.unstable_getCurrentPriorityLevel,Qe=t.unstable_ImmediatePriority,$e=t.unstable_UserBlockingPriority,et=t.unstable_NormalPriority,tt=t.unstable_LowPriority,nt=t.unstable_IdlePriority,rt=t.log,it=t.unstable_setDisableYieldValue,at=null,ot=null;function st(e){if(typeof rt==`function`&&it(e),ot&&typeof ot.setStrictMode==`function`)try{ot.setStrictMode(at,e)}catch{}}var ct=Math.clz32?Math.clz32:dt,lt=Math.log,ut=Math.LN2;function dt(e){return e>>>=0,e===0?32:31-(lt(e)/ut|0)|0}var ft=256,pt=262144,mt=4194304;function ht(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function gt(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&134217727;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=ht(n))):i=ht(o):i=ht(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=ht(n))):i=ht(o)):i=ht(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function _t(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function vt(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-ct(n),i=1<<r;t|=e[r],n&=~i}return t}function yt(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function bt(){var e=mt;return mt<<=1,!(mt&62914560)&&(mt=4194304),e}function xt(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function St(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Ct(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-ct(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&wt(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function wt(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-ct(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|1073741824|n&261930}function Tt(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-ct(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function Et(e,t){var n=t&-t;return n=n&42?1:Dt(n),(n&(e.suspendedLanes|t))===0?n:0}function Dt(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Ot(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function kt(){var e=D.p;return e===0?(e=window.event,e===void 0?32:Ch(e.type)):e}function At(e,t){var n=D.p;try{return D.p=e,t()}finally{D.p=n}}var jt=Math.random().toString(36).slice(2),Mt=`__reactFiber$`+jt,Nt=`__reactProps$`+jt,Pt=`__reactContainer$`+jt,Ft=`__reactEvents$`+jt,It=`__reactListeners$`+jt,Lt=`__reactHandles$`+jt,Rt=`__reactResources$`+jt,zt=`__reactMarker$`+jt,Bt=`__reactLoad$`+jt;function Vt(e){delete e[Mt],delete e[Nt],delete e[It],delete e[Lt]}function Ht(e){var t;if(t=e[Mt])return t;for(var n=e.parentNode;n;){if(t=n[Pt]||n[Mt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=fm(e);e!==null;){if(n=e[Mt])return n;e=fm(e)}return t}e=n,n=e.parentNode}return null}function Ut(e){if(e=e[Mt]||e[Pt]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Wt(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function Gt(e){var t=e[Rt];return t||=e[Rt]={hoistableStyles:new Map,hoistableScripts:new Map},t}function Kt(e){e[zt]=!0}function qt(e){e[Bt]=void 0}var Jt=new Set,Yt={};function Xt(e,t){Zt(e,t),Zt(e+`Capture`,t)}function Zt(e,t){for(Yt[e]=t,e=0;e<t.length;e++)Jt.add(t[e])}var Qt=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),$t={},en={};function tn(e){return Ge.call(en,e)?!0:Ge.call($t,e)?!1:Qt.test(e)?en[e]=!0:($t[e]=!0,!1)}var k=!1;function nn(){var e=k;return k=!1,e}function rn(e,t,n){if(tn(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function an(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function on(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function sn(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:return e;case`object`:return e;default:return``}}function cn(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function ln(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function un(e){if(!e._valueTracker){var t=cn(e)?`checked`:`value`;e._valueTracker=ln(e,t,``+e[t])}}function dn(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=cn(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}var fn=/[\n"\\]/g;function pn(e){return e.replace(fn,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function mn(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+sn(t)):e.value!==``+sn(t)&&(e.value=``+sn(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):gn(e,sn(n)):o===`number`&&e.value==t?gn(e,sn(e.value)):gn(e,sn(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+sn(s):e.removeAttribute(`name`)}function hn(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){un(e);return}n=n==null?``:``+sn(n),t=t==null?n:``+sn(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),un(e)}function gn(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function _n(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+sn(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function vn(e,t,n){if(t!=null&&(t=``+sn(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n==null?``:``+sn(n)}function yn(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(we(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}n??=``,t=n}n=sn(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),un(e)}function bn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var xn=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function Sn(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||xn.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function Cn(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,k=!0);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&(Sn(e,a,r),k=!0)}else for(var o in t)t.hasOwnProperty(o)&&Sn(e,o,t[o])}function wn(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var Tn=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),En=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Dn(e){return En.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function On(){}var kn=null;function An(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var jn=null,Mn=null;function Nn(e){var t=Ut(e);if(t&&(e=t.stateNode)){var n=e[Nt]||null;a:switch(e=t.stateNode,t.type){case`input`:if(mn(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+pn(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[Nt]||null;if(!a)throw Error(i(90));mn(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&dn(r)}break a;case`textarea`:vn(e,n.value,n.defaultValue);break a;case`select`:t=n.value,t!=null&&_n(e,!!n.multiple,t,!1)}}}var Pn=!1;function Fn(e,t,n){if(Pn)return e(t,n);Pn=!0;try{return e(t)}finally{if(Pn=!1,(jn!==null||Mn!==null)&&(zd(),jn&&(t=jn,e=Mn,Mn=jn=null,Nn(t),e)))for(t=0;t<e.length;t++)Nn(e[t])}}function In(e,t){var n=e.stateNode;if(n===null)return null;var r=n[Nt]||null;if(r===null)return null;n=r[t];a:switch(t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break a;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var A=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,Ln=!1;if(A)try{var Rn={};Object.defineProperty(Rn,"passive",{get:function(){Ln=!0}}),window.addEventListener(`test`,Rn,Rn),window.removeEventListener(`test`,Rn,Rn)}catch{Ln=!1}var zn=null,Bn=null,Vn=null;function Hn(){if(Vn)return Vn;var e,t=Bn,n=t.length,r,i=`value`in zn?zn.value:zn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return Vn=i.slice(e,1<r?1-r:void 0)}function Un(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Wn(){return!0}function Gn(){return!1}function Kn(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?Wn:Gn,this.isPropagationStopped=Gn,this}return S(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=Wn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=Wn)},persist:function(){},isPersistent:Wn}),t}var qn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Jn=Kn(qn),Yn=S({},qn,{view:0,detail:0}),Xn=Kn(Yn),Zn,Qn,$n,er=S({},Yn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:dr,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==$n&&($n&&e.type===`mousemove`?(Zn=e.screenX-$n.screenX,Qn=e.screenY-$n.screenY):Qn=Zn=0,$n=e),Zn)},movementY:function(e){return`movementY`in e?e.movementY:Qn}}),tr=Kn(er),nr=Kn(S({},er,{dataTransfer:0})),rr=Kn(S({},Yn,{relatedTarget:0})),ir=Kn(S({},qn,{animationName:0,elapsedTime:0,pseudoElement:0})),ar=Kn(S({},qn,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),or=Kn(S({},qn,{data:0})),sr={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},cr={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},lr={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function ur(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=lr[e])?!!t[e]:!1}function dr(){return ur}var fr=Kn(S({},Yn,{key:function(e){if(e.key){var t=sr[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=Un(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?cr[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:dr,charCode:function(e){return e.type===`keypress`?Un(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?Un(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),pr=Kn(S({},er,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),mr=Kn(S({},qn,{submitter:0})),hr=Kn(S({},Yn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:dr})),gr=Kn(S({},qn,{propertyName:0,elapsedTime:0,pseudoElement:0})),_r=Kn(S({},er,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),vr=Kn(S({},qn,{newState:0,oldState:0,source:0})),yr=[9,13,27,32],br=A&&`CompositionEvent`in window,xr=null;A&&`documentMode`in document&&(xr=document.documentMode);var Sr=A&&`TextEvent`in window&&!xr,j=A&&(!br||xr&&8<xr&&11>=xr),Cr=` `,wr=!1;function Tr(e,t){switch(e){case`keyup`:return yr.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function Er(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var Dr=!1;function Or(e,t){switch(e){case`compositionend`:return Er(t);case`keypress`:return t.which===32?(wr=!0,Cr):null;case`textInput`:return e=t.data,e===Cr&&wr?null:e;default:return null}}function kr(e,t){if(Dr)return e===`compositionend`||!br&&Tr(e,t)?(e=Hn(),Vn=Bn=zn=null,Dr=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return j&&t.locale!==`ko`?null:t.data;default:return null}}var Ar={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function jr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!Ar[e.type]:t===`textarea`}function Mr(e,t,n,r){jn?Mn?Mn.push(r):Mn=[r]:jn=r,t=Jf(t,`onChange`),0<t.length&&(n=new Jn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var Nr=null,Pr=null;function Fr(e){Vf(e,0)}function Ir(e){if(dn(Wt(e)))return e}function Lr(e,t){if(e===`change`)return t}var Rr=!1;if(A){var zr;if(A){var Br=`oninput`in document;if(!Br){var Vr=document.createElement(`div`);Vr.setAttribute(`oninput`,`return;`),Br=typeof Vr.oninput==`function`}zr=Br}else zr=!1;Rr=zr&&(!document.documentMode||9<document.documentMode)}function Hr(){Nr&&(Nr.detachEvent(`onpropertychange`,Ur),Pr=Nr=null)}function Ur(e){if(e.propertyName===`value`&&Ir(Pr)){var t=[];Mr(t,Pr,e,An(e)),Fn(Fr,t)}}function Wr(e,t,n){e===`focusin`?(Hr(),Nr=t,Pr=n,Nr.attachEvent(`onpropertychange`,Ur)):e===`focusout`&&Hr()}function Gr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return Ir(Pr)}function Kr(e,t){if(e===`click`)return Ir(t)}function qr(e,t){if(e===`input`||e===`change`)return Ir(t)}function Jr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var Yr=typeof Object.is==`function`?Object.is:Jr;function Xr(e,t){if(Yr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!Ge.call(t,i)||!Yr(e[i],t[i]))return!1}return!0}function Zr(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function Qr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function $r(e,t){var n=Qr(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}a:{for(;n;){if(n.nextSibling){n=n.nextSibling;break a}n=n.parentNode}n=void 0}n=Qr(n)}}function ei(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?ei(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function ti(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Zr(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Zr(e.document)}return t}function ni(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var ri=A&&`documentMode`in document&&11>=document.documentMode,ii=null,ai=null,oi=null,si=!1;function ci(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;si||ii==null||ii!==Zr(r)||(r=ii,`selectionStart`in r&&ni(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),oi&&Xr(oi,r)||(oi=r,r=Jf(ai,`onSelect`),0<r.length&&(t=new Jn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=ii)))}function li(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var ui={animationend:li(`Animation`,`AnimationEnd`),animationiteration:li(`Animation`,`AnimationIteration`),animationstart:li(`Animation`,`AnimationStart`),transitionrun:li(`Transition`,`TransitionRun`),transitionstart:li(`Transition`,`TransitionStart`),transitioncancel:li(`Transition`,`TransitionCancel`),transitionend:li(`Transition`,`TransitionEnd`)},di={},fi={};A&&(fi=document.createElement(`div`).style,`AnimationEvent`in window||(delete ui.animationend.animation,delete ui.animationiteration.animation,delete ui.animationstart.animation),`TransitionEvent`in window||delete ui.transitionend.transition);function pi(e){if(di[e])return di[e];if(!ui[e])return e;var t=ui[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in fi)return di[e]=t[n];return e}var mi=pi(`animationend`),hi=pi(`animationiteration`),gi=pi(`animationstart`),_i=pi(`transitionrun`),vi=pi(`transitionstart`),yi=pi(`transitioncancel`),bi=pi(`transitionend`),xi=new Map,Si=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);Si.push(`scrollEnd`);function Ci(e,t){xi.set(e,t),Xt(t,[e])}var wi=0;function Ti(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=bd.identifierPrefix;var n=wi++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function Ei(e){if(e==null||typeof e==`string`)return e;var t=null,n=Od;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function Di(e,t){return e=Ei(e),t=Ei(t),t==null?e===`auto`?null:e:t===`auto`?null:t}var Oi=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},ki=[],Ai=0,ji=0;function Mi(){for(var e=Ai,t=ji=Ai=0;t<e;){var n=ki[t];ki[t++]=null;var r=ki[t];ki[t++]=null;var i=ki[t];ki[t++]=null;var a=ki[t];if(ki[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&Ii(n,i,a)}}function Ni(e,t,n,r){ki[Ai++]=e,ki[Ai++]=t,ki[Ai++]=n,ki[Ai++]=r,ji|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Pi(e,t,n,r){return Ni(e,t,n,r),Li(e)}function Fi(e,t){return Ni(e,null,null,t),Li(e)}function Ii(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-ct(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function Li(e){if(50<kd)throw kd=0,Ad=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Ri={};function zi(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Bi(e,t,n,r){return new zi(e,t,n,r)}function Vi(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Hi(e,t){var n=e.alternate;return n===null?(n=Bi(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Ui(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Wi(e,t,n,r,a,o){var s=0;if(r=e,typeof r==`function`)Vi(r)&&(s=1);else if(typeof r==`string`)s=qm(e,n,Ae.current)?26:e===`html`||e===`head`||e===`body`?27:5;else a:switch(r){case he:return e=Bi(31,n,t,a),e.elementType=he,e.lanes=o,e;case oe:return Gi(n.children,a,o,t);case se:s=8,a|=24;break;case ce:return e=Bi(12,n,t,a|2),e.elementType=ce,e.lanes=o,e;case de:return e=Bi(13,n,t,a),e.elementType=de,e.lanes=o,e;case fe:return e=Bi(19,n,t,a),e.elementType=fe,e.lanes=o,e;case ge:case ve:return e=a|32,e=Bi(30,n,t,e),e.elementType=ve,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case T:s=10;break a;case le:s=9;break a;case ue:s=11;break a;case pe:s=14;break a;case me:s=16,r=null;break a}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=Bi(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function Gi(e,t,n,r){return e=Bi(7,e,r,t),e.lanes=n,e}function Ki(e,t,n){return e=Bi(6,e,null,t),e.lanes=n,e}function qi(e){var t=Bi(18,null,null,0);return t.stateNode=e,t}function Ji(e,t,n){return t=Bi(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Yi=new WeakMap;function Xi(e,t){if(typeof e==`object`&&e){var n=Yi.get(e);return n===void 0?(t={value:e,source:t,stack:We(t)},Yi.set(e,t),t):n}return{value:e,source:t,stack:We(t)}}var Zi=[],Qi=0,$i=null,ea=0,ta=[],na=0,ra=null,ia=1,aa=``;function oa(e,t){Zi[Qi++]=ea,Zi[Qi++]=$i,$i=e,ea=t}function sa(e,t,n){ta[na++]=ia,ta[na++]=aa,ta[na++]=ra,ra=e;var r=ia;e=aa;var i=32-ct(r)-1;r&=~(1<<i),n+=1;var a=32-ct(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,ia=1<<32-ct(t)+i|n<<i|r,aa=a+e}else ia=1<<a|n<<i|r,aa=e}function ca(e){e.return!==null&&(oa(e,1),sa(e,1,0))}function la(e){for(;e===$i;)$i=Zi[--Qi],Zi[Qi]=null,ea=Zi[--Qi],Zi[Qi]=null;for(;e===ra;)ra=ta[--na],ta[na]=null,aa=ta[--na],ta[na]=null,ia=ta[--na],ta[na]=null}function ua(e,t){ta[na++]=ia,ta[na++]=aa,ta[na++]=ra,ia=t.id,aa=t.overflow,ra=e}var da=null,M=null,N=!1,fa=null,pa=!1,ma=Error(i(519));function ha(e){throw xa(Xi(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),ma}function ga(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[Mt]=e,t[Nt]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<zf.length;n++)Q(zf[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),hn(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),yn(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||ep(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=On),t=!0):t=!1,t||ha(e,!0)}function _a(e){for(da=e.return;da;)switch(da.tag){case 5:case 31:case 13:pa=!1;return;case 27:case 3:pa=!0;return;default:da=da.return}}function va(e){if(e!==da)return!1;if(!N)return _a(e),N=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||pp(e.type,e.memoizedProps)),n=!n),n&&M&&ha(e),_a(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));M=dm(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));M=dm(e)}else t===27?(t=M,Sp(e.type)?(e=um,um=null,M=e):M=t):M=da?lm(e.stateNode.nextSibling):null;return!0}function ya(){M=da=null,N=!1}function ba(){var e=fa;return e!==null&&(pd===null?pd=e:pd.push.apply(pd,e),fa=null),e}function xa(e){fa===null?fa=[e]:fa.push(e)}var Sa=Oe(null),Ca=null,wa=null;function Ta(e,t,n){O(Sa,t._currentValue),t._currentValue=n}function Ea(e){e._currentValue=Sa.current,ke(Sa)}function Da(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function Oa(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;a:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),Da(o.return,n,e),r||(s=null);break a}o=c.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(i(341));s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),Da(s,n,e),s=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,s=a.alternate,s!==null&&(s.lanes|=n),Da(a.return,n,e),s=a.child,s=s===null?null:s.sibling):s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function ka(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if(s=s.memoizedProps,s!==null){var c=a.type;Yr(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===Ne.current){if(s=a.alternate,s===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[sh]:e.push(sh))}a=a.return}return e!==null&&Oa(t,e,n,r),t.flags|=262144,e!==null}function Aa(e){for(e=e.firstContext;e!==null;){if(!Yr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ja(e){Ca=e,wa=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Ma(e){return Pa(Ca,e)}function Na(e,t){return Ca===null&&ja(e),Pa(e,t)}function Pa(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},wa===null){if(e===null)throw Error(i(308));wa=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else wa=wa.next=t;return n}var Fa=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},Ia=t.unstable_scheduleCallback,La=t.unstable_NormalPriority,P={$$typeof:T,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ra(){return{controller:new Fa,data:new Map,refCount:0}}function za(e){e.refCount--,e.refCount===0&&Ia(La,function(){e.controller.abort()})}function Ba(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var Va=null;function Ha(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Ua=null,Wa=0,Ga=0,Ka=null;function qa(e,t){if(Ua===null){var n=Ua=[];Wa=0,Ga=Pf(),Ka={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return Wa++,t.then(Ja,Ja),t}function Ja(){if(--Wa===0&&(Va=null,Ua!==null)){Ka!==null&&(Ka.status=`fulfilled`);var e=Ua;Ua=null,Ga=0,Ka=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Ya(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var Xa=E.S;E.S=function(e,t){if(gd=Xe(),typeof t==`object`&&t&&typeof t.then==`function`&&qa(e,t),Va!==null)for(var n=bf;n!==null;)Ba(n,Va),n=n.next;if(n=e.types,n!==null){for(var r=bf;r!==null;)Ba(r,n),r=r.next;if(Ga!==0){r=Va,r===null&&(r=Va=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}Xa!==null&&Xa(e,t)};var Za=Oe(null);function Qa(){var e=Za.current;return e===null?G.pooledCache:e}function $a(e,t){t===null?O(Za,Za.current):O(Za,t.pool)}function eo(){var e=Qa();return e===null?null:{parent:P._currentValue,pool:e}}var to=Error(i(460)),no=Error(i(474)),ro=Error(i(542)),io={then:function(){}};function ao(e){return e=e.status,e===`fulfilled`||e===`rejected`}function oo(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(On,On),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,uo(e),e===void 0&&!(`reason`in t)?Error(i(600)):e;default:if(typeof t.status==`string`)t.then(On,On);else{if(e=G,e!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,uo(e),e}throw co=t,to}}function so(e){try{var t=e._init;return t(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(co=e,to):e}}var co=null;function lo(){if(co===null)throw Error(i(459));var e=co;return co=null,e}function uo(e){if(e===to||e===ro)throw Error(i(483))}var fo=null,po=0;function mo(e){var t=po;return po+=1,fo===null&&(fo=[]),oo(fo,e,t)}function ho(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function go(e,t){throw t.$$typeof===ae?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function _o(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=Hi(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=134217730,n):(r=r.index,r<n?(t.flags|=2,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=134217730),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=Ki(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===oe?(e=d(e,t,n.props.children,r,n.key),ho(e,n),e):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===me&&so(i)===t.type)?(t=a(t,n.props),ho(t,n),t.return=e,t):(t=Wi(n.type,n.key,n.props,null,e.mode,r),ho(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=Ji(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=Gi(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=Ki(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case C:return n=Wi(t.type,t.key,t.props,null,e.mode,n),ho(n,t),n.return=e,n;case w:return t=Ji(t,e.mode,n),t.return=e,t;case me:return t=so(t),f(e,t,n)}if(we(t)||xe(t))return t=Gi(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,mo(t),n);if(t.$$typeof===T)return f(e,Na(e,t),n);go(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case C:return n.key===i?l(e,t,n,r):null;case w:return n.key===i?u(e,t,n,r):null;case me:return n=so(n),p(e,t,n,r)}if(we(n)||xe(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,mo(n),r);if(n.$$typeof===T)return p(e,t,Na(e,n),r);go(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case C:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case w:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case me:return r=so(r),m(e,t,n,r,i)}if(we(r)||xe(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,mo(r),i);if(r.$$typeof===T)return m(e,t,n,Na(t,r),i);go(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),N&&oa(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return N&&oa(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&(_=g.alternate,_!==null&&d.delete(_.key===null?h:_.key)),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),N&&oa(i,h),l}function g(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),N&&oa(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(a,v.value,l),v!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return N&&oa(a,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,a,g,v.value,l),v!==null&&(e&&(_=v.alternate,_!==null&&h.delete(_.key===null?g:_.key)),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),N&&oa(a,g),u}function _(e,r,o,c){if(typeof o==`object`&&o&&o.type===oe&&o.key===null&&o.props.ref===void 0&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case C:a:{for(var l=o.key;r!==null;){if(r.key===l){if(l=o.type,l===oe){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),ho(c,o),c.return=e,e=c;break a}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===me&&so(l)===r.type){n(e,r.sibling),c=a(r,o.props),ho(c,o),c.return=e,e=c;break a}n(e,r);break}t(e,r),r=r.sibling}o.type===oe?(c=Gi(o.props.children,e.mode,c,o.key),ho(c,o),c.return=e,e=c):(c=Wi(o.type,o.key,o.props,null,e.mode,c),ho(c,o),c.return=e,e=c)}return s(e);case w:a:{for(l=o.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break a}n(e,r);break}t(e,r),r=r.sibling}c=Ji(o,e.mode,c),c.return=e,e=c}return s(e);case me:return o=so(o),_(e,r,o,c)}if(we(o))return h(e,r,o,c);if(xe(o)){if(l=xe(o),typeof l!=`function`)throw Error(i(150));return o=l.call(o),g(e,r,o,c)}if(typeof o.then==`function`)return _(e,r,mo(o),c);if(o.$$typeof===T)return _(e,r,Na(e,o),c);go(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=Ki(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{po=0;var i=_(e,t,n,r);return fo=null,i}catch(t){if(t===to||t===ro)throw t;var a=Bi(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var vo=_o(!0),yo=_o(!1),bo=!1;function xo(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function So(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Co(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function wo(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,W&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=Li(e),Ii(e,null,n),t}return Ni(e,r,t,n),Li(e)}function To(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Tt(e,n)}}function Eo(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Do=!1;function Oo(){if(Do){var e=Ka;if(e!==null)throw e}}function ko(e,t,n,r){Do=!1;var i=e.updateQueue;bo=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(q&f)===f:(r&f)===f){f!==0&&f===Ga&&(Do=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});a:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(m=h.payload,typeof m==`function`){d=m.call(g,d,f);break a}d=m;break a;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,f=typeof m==`function`?m.call(g,d,f):m,f==null)break a;d=S({},d,f);break a;case 2:bo=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),sd|=o,e.lanes=o,e.memoizedState=d}}function Ao(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function jo(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Ao(n[e],t)}var Mo=Oe(null),No=Oe(0);function Po(e,t){e=od,O(No,e),O(Mo,t),od=e|t.baseLanes}function Fo(){O(No,od),O(Mo,Mo.current)}function Io(){od=No.current,ke(Mo),ke(No)}var Lo=Oe(null),Ro=null;function zo(e){var t=e.alternate;O(Wo,Wo.current&1),O(Lo,e),Ro===null&&(t===null||Mo.current!==null||t.memoizedState!==null)&&(Ro=e)}function Bo(e){O(Wo,Wo.current),O(Lo,e),Ro===null&&(Ro=e)}function Vo(e){e.tag===22?(O(Wo,Wo.current),O(Lo,e),Ro===null&&(Ro=e)):Ho()}function Ho(){O(Wo,Wo.current),O(Lo,Lo.current)}function Uo(e){ke(Lo),Ro===e&&(Ro=null),ke(Wo)}var Wo=Oe(0);function Go(e,t){O(Lo,Lo.current),O(Wo,t)}function Ko(e){ke(Wo),ke(Lo),Ro===e&&(Ro=null)}function qo(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||om(n)||sm(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Jo=0,F=null,I=null,L=null,Yo=!1,Xo=!1,Zo=!1,Qo=0,$o=0,es=null,ts=0;function R(){throw Error(i(321))}function ns(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Yr(e[n],t[n]))return!1;return!0}function rs(e,t,n,r,i,a){return Jo=a,F=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,E.H=e===null||e.memoizedState===null?yc:bc,Zo=!1,a=n(r,i),Zo=!1,Xo&&(a=as(t,n,r,i)),is(e),a}function is(e){E.H=vc;var t=I!==null&&I.next!==null;if(Jo=0,L=I=F=null,Yo=!1,$o=0,es=null,t)throw Error(i(300));e===null||B||(e=e.dependencies,e!==null&&Aa(e)&&(B=!0))}function as(e,t,n,r){F=e;var a=0;do{if(Xo&&(es=null),$o=0,Xo=!1,25<=a)throw Error(i(301));if(a+=1,L=I=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}E.H=xc,o=t(n,r)}while(Xo);return o}function os(){var e=E.H,t=e.useState()[0];return t=typeof t.then==`function`?fs(t):t,e=e.useState()[0],(I===null?null:I.memoizedState)!==e&&(F.flags|=1024),t}function ss(){var e=Qo!==0;return Qo=0,e}function cs(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function ls(e){if(Yo){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Yo=!1}Jo=0,L=I=F=null,Xo=!1,$o=Qo=0,es=null}function us(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return L===null?F.memoizedState=L=e:L=L.next=e,L}function z(){if(I===null){var e=F.alternate;e=e===null?null:e.memoizedState}else e=I.next;var t=L===null?F.memoizedState:L.next;if(t!==null)L=t,I=e;else{if(e===null)throw F.alternate===null?Error(i(467)):Error(i(310));I=e,e={memoizedState:I.memoizedState,baseState:I.baseState,baseQueue:I.baseQueue,queue:I.queue,next:null},L===null?F.memoizedState=L=e:L=L.next=e}return L}function ds(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function fs(e){var t=$o;return $o+=1,es===null&&(es=[]),e=oo(es,e,t),t=F,(L===null?t.memoizedState:L.next)===null&&(t=t.alternate,E.H=t===null||t.memoizedState===null?yc:bc),e}function ps(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return fs(e);if(e.$$typeof===ye)return;if(e.$$typeof===T)return Ma(e)}throw Error(i(438,String(e)))}function ms(e){var t=null,n=F.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=F.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=ds(),F.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=_e;return t.index++,n}function hs(e,t){return typeof t==`function`?t(e):t}function gs(e){return _s(z(),I,e)}function _s(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(Jo&f)===f:(q&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===Ga&&(d=!0);else if((Jo&p)===p){u=u.next,p===Ga&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,F.lanes|=p,sd|=p;f=u.action,Zo&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,F.lanes|=f,sd|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!Yr(o,e.memoizedState)&&(B=!0,d&&(n=Ka,n!==null)))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function vs(e){var t=z(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);Yr(o,t.memoizedState)||(B=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function ys(e,t,n){var r=F,a=z(),o=N;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!Yr((I||a).memoizedState,n);if(s&&(a.memoizedState=n,B=!0),a=a.queue,Ws(Ss.bind(null,r,a,e),[e]),e=a.getSnapshot!==t||s||L!==null&&!!(L.memoizedState.tag&1),zs(e?9:8,{destroy:void 0},xs.bind(null,r,a,n,t),null),e){if(r.flags|=2048,G===null)throw Error(i(349));o||Jo&127||bs(r,t,n)}return n}function bs(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=F.updateQueue,t===null?(t=ds(),F.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function xs(e,t,n,r){t.value=n,t.getSnapshot=r,Cs(t)&&ws(e)}function Ss(e,t,n){return n(function(){Cs(t)&&ws(e)})}function Cs(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Yr(e,n)}catch{return!0}}function ws(e){var t=Fi(e,2);t!==null&&Pd(t,e,2)}function Ts(e){var t=us();if(typeof e==`function`){var n=e;if(e=n(),Zo){st(!0);try{n()}finally{st(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:hs,lastRenderedState:e},t}function Es(e,t,n,r){return e.baseState=n,_s(e,I,typeof r==`function`?r:hs)}function Ds(e,t,n,r,a){if(hc(e))throw Error(i(485));if(e=t.action,e!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};E.T===null?o.isTransition=!1:n(!0),r(o),n=t.pending,n===null?(o.next=t.pending=o,Os(t,o)):(o.next=n.next,t.pending=n.next=o)}}function Os(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=E.T,o={};o.types=a===null?null:a.types,E.T=o;try{var s=n(i,r),c=E.S;c!==null&&c(o,s),ks(e,t,s)}catch(n){js(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),E.T=a}}else try{a=n(i,r),ks(e,t,a)}catch(n){js(e,t,n)}}function ks(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){As(e,t,n)},function(n){return js(e,t,n)}):As(e,t,n)}function As(e,t,n){t.status=`fulfilled`,t.value=n,Ms(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Os(e,n)))}function js(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,Ms(t),t=t.next;while(t!==r)}e.action=null}function Ms(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Ns(e,t){return t}function Ps(e,t){if(N){var n=G.formState;if(n!==null){a:{var r=F;if(N){if(M){b:{for(var i=M,a=pa;i.nodeType!==8;){if(!a){i=null;break b}if(i=lm(i.nextSibling),i===null){i=null;break b}}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){M=lm(i.nextSibling),r=i.data===`F!`;break a}}ha(r)}r=!1}r&&(t=n[0])}}return n=us(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ns,lastRenderedState:t},n.queue=r,n=fc.bind(null,F,r),r.dispatch=n,r=Ts(!1),a=mc.bind(null,F,!1,r.queue),r=us(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=Ds.bind(null,F,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function Fs(e){return Is(z(),I,e)}function Is(e,t,n){if(t=_s(e,t,Ns)[0],e=gs(hs)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=fs(t)}catch(e){throw e===to?ro:e}else r=t;t=z();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(F.flags|=2048,zs(9,{destroy:void 0},Ls.bind(null,i,n),null)),[r,a,e]}function Ls(e,t){e.action=t}function Rs(e){var t=z(),n=I;if(n!==null)return Is(t,n,e);z(),t=t.memoizedState,n=z();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function zs(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=F.updateQueue,t===null&&(t=ds(),F.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function Bs(){return z().memoizedState}function Vs(e,t,n,r){var i=us();F.flags|=e,i.memoizedState=zs(1|t,{destroy:void 0},n,r===void 0?null:r)}function Hs(e,t,n,r){var i=z();r=r===void 0?null:r;var a=i.memoizedState.inst;I!==null&&r!==null&&ns(r,I.memoizedState.deps)?i.memoizedState=zs(t,a,n,r):(F.flags|=e,i.memoizedState=zs(1|t,a,n,r))}function Us(e,t){Vs(8390656,8,e,t)}function Ws(e,t){Hs(2048,8,e,t)}function Gs(e){F.flags|=4;var t=F.updateQueue;if(t===null)t=ds(),F.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Ks(e){var t=z().memoizedState;return Gs({ref:t,nextImpl:e}),function(){if(W&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function qs(e,t){return Hs(4,2,e,t)}function Js(e,t){return Hs(4,4,e,t)}function Ys(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Xs(e,t,n){n=n==null?null:n.concat([e]),Hs(4,4,Ys.bind(null,t,e),n)}function Zs(){}function Qs(e,t){var n=z();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&ns(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function $s(e,t){var n=z();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&ns(t,r[1]))return r[0];if(r=e(),Zo){st(!0);try{e()}finally{st(!1)}}return n.memoizedState=[r,t],r}function ec(e,t,n){return n===void 0||Jo&1073741824&&!(q&261930)?e.memoizedState=t:(e.memoizedState=n,e=Md(),F.lanes|=e,sd|=e,n)}function tc(e,t,n,r){return Yr(n,t)?n:Mo.current===null?!(Jo&106)||Jo&1073741824&&!(q&261930)?(B=!0,e.memoizedState=n):(e=Md(),F.lanes|=e,sd|=e,t):(e=ec(e,n,r),Yr(e,t)||(B=!0),e)}function nc(e,t,n,r,i){var a=D.p;D.p=a!==0&&8>a?a:8;var o=E.T,s={};s.types=o===null?null:o.types,E.T=s,mc(e,!1,t,n);try{var c=i(),l=E.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?pc(e,t,Ya(c,r),jd(e)):pc(e,t,r,jd(e))}catch(n){pc(e,t,{then:function(){},status:`rejected`,reason:n},jd())}finally{D.p=a,o!==null&&s.types!==null&&(o.types=s.types),E.T=o}}function rc(){}function ic(e,t,n,r){if(e.tag!==5)throw Error(i(476));var a=ac(e).queue;nc(e,a,t,Te,n===null?rc:function(){return oc(e),n(r)})}function ac(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Te,baseState:Te,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:hs,lastRenderedState:Te},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:hs,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function oc(e){var t=ac(e);t.next===null&&(t=e.alternate.memoizedState),pc(e,t.next.queue,{},jd())}function sc(){return Ma(sh)}function cc(){return z().memoizedState}function lc(){return z().memoizedState}function uc(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=jd();e=Co(n);var r=wo(t,e,n);r!==null&&(Pd(r,t,n),To(r,t,n)),t={cache:Ra()},e.payload=t;return}t=t.return}}function dc(e,t,n){var r=jd();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},hc(e)?gc(t,n):(n=Pi(e,t,n,r),n!==null&&(Pd(n,e,r),_c(n,t,r)))}function fc(e,t,n){pc(e,t,n,jd())}function pc(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(hc(e))gc(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,Yr(s,o))return Ni(e,t,i,0),G===null&&Mi(),!1}catch{}if(n=Pi(e,t,i,r),n!==null)return Pd(n,e,r),_c(n,t,r),!0}return!1}function mc(e,t,n,r){if(r={lane:2,revertLane:Pf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},hc(e)){if(t)throw Error(i(479))}else t=Pi(e,n,r,2),t!==null&&Pd(t,e,2)}function hc(e){var t=e.alternate;return e===F||t!==null&&t===F}function gc(e,t){Xo=Yo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function _c(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Tt(e,n)}}var vc={readContext:Ma,use:ps,useCallback:R,useContext:R,useEffect:R,useImperativeHandle:R,useLayoutEffect:R,useInsertionEffect:R,useMemo:R,useReducer:R,useRef:R,useState:R,useDebugValue:R,useDeferredValue:R,useTransition:R,useSyncExternalStore:R,useId:R,useHostTransitionStatus:R,useFormState:R,useActionState:R,useOptimistic:R,useMemoCache:R,useCacheRefresh:R,useEffectEvent:R},yc={readContext:Ma,use:ps,useCallback:function(e,t){return us().memoizedState=[e,t===void 0?null:t],e},useContext:Ma,useEffect:Us,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),Vs(4194308,4,Ys.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Vs(4194308,4,e,t)},useInsertionEffect:function(e,t){Vs(4,2,e,t)},useMemo:function(e,t){var n=us();t=t===void 0?null:t;var r=e();if(Zo){st(!0);try{e()}finally{st(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=us();if(n!==void 0){var i=n(t);if(Zo){st(!0);try{n(t)}finally{st(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=dc.bind(null,F,e),[r.memoizedState,e]},useRef:function(e){var t=us();return e={current:e},t.memoizedState=e},useState:function(e){e=Ts(e);var t=e.queue,n=fc.bind(null,F,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Zs,useDeferredValue:function(e,t){return ec(us(),e,t)},useTransition:function(){var e=Ts(!1);return e=nc.bind(null,F,e.queue,!0,!1),us().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=F,a=us();if(N){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),G===null)throw Error(i(349));q&127||bs(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,Us(Ss.bind(null,r,o,e),[e]),r.flags|=2048,zs(9,{destroy:void 0},xs.bind(null,r,o,n,t),null),n},useId:function(){var e=us(),t=G.identifierPrefix;if(N){var n=aa,r=ia;n=(r&~(1<<32-ct(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=Qo++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=ts++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:sc,useFormState:Ps,useActionState:Ps,useOptimistic:function(e){var t=us();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=mc.bind(null,F,!0,n),n.dispatch=t,[e,t]},useMemoCache:ms,useCacheRefresh:function(){return us().memoizedState=uc.bind(null,F)},useEffectEvent:function(e){var t=us(),n={impl:e};return t.memoizedState=n,function(){if(W&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},bc={readContext:Ma,use:ps,useCallback:Qs,useContext:Ma,useEffect:Ws,useImperativeHandle:Xs,useInsertionEffect:qs,useLayoutEffect:Js,useMemo:$s,useReducer:gs,useRef:Bs,useState:function(){return gs(hs)},useDebugValue:Zs,useDeferredValue:function(e,t){return tc(z(),I.memoizedState,e,t)},useTransition:function(){var e=gs(hs)[0],t=z().memoizedState;return[typeof e==`boolean`?e:fs(e),t]},useSyncExternalStore:ys,useId:cc,useHostTransitionStatus:sc,useFormState:Fs,useActionState:Fs,useOptimistic:function(e,t){return Es(z(),I,e,t)},useMemoCache:ms,useCacheRefresh:lc,useEffectEvent:Ks},xc={readContext:Ma,use:ps,useCallback:Qs,useContext:Ma,useEffect:Ws,useImperativeHandle:Xs,useInsertionEffect:qs,useLayoutEffect:Js,useMemo:$s,useReducer:vs,useRef:Bs,useState:function(){return vs(hs)},useDebugValue:Zs,useDeferredValue:function(e,t){var n=z();return I===null?ec(n,e,t):tc(n,I.memoizedState,e,t)},useTransition:function(){var e=vs(hs)[0],t=z().memoizedState;return[typeof e==`boolean`?e:fs(e),t]},useSyncExternalStore:ys,useId:cc,useHostTransitionStatus:sc,useFormState:Rs,useActionState:Rs,useOptimistic:function(e,t){var n=z();return I===null?(n.baseState=e,[e,n.queue.dispatch]):Es(n,I,e,t)},useMemoCache:ms,useCacheRefresh:lc,useEffectEvent:Ks};function Sc(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:S({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Cc={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=jd(),i=Co(r);i.payload=t,n!=null&&(i.callback=n),t=wo(e,i,r),t!==null&&(Pd(t,e,r),To(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=jd(),i=Co(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=wo(e,i,r),t!==null&&(Pd(t,e,r),To(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=jd(),r=Co(n);r.tag=2,t!=null&&(r.callback=t),t=wo(e,r,n),t!==null&&(Pd(t,e,n),To(t,e,n))}};function wc(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Xr(n,r)||!Xr(i,a):!0}function Tc(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Cc.enqueueReplaceState(t,t.state,null)}function Ec(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=S({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function Dc(e){Oi(e)}function Oc(e){console.error(e)}function kc(e){Oi(e)}function Ac(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function jc(e,t,n){try{var r=e.onCaughtError;r(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function Mc(e,t,n){return n=Co(n),n.tag=3,n.payload={element:null},n.callback=function(){Ac(e,t)},n}function Nc(e){return e=Co(e),e.tag=3,e}function Pc(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){jc(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){jc(t,n,r),typeof i!=`function`&&(yd===null?yd=new Set([this]):yd.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function Fc(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&ka(t,n,a,!0),n=Lo.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Ro===null?Kd():n.alternate===null&&Y===0&&(Y=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===io?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),mf(e,r,a)),!1;case 22:return n.flags|=65536,r===io?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),mf(e,r,a)),!1}throw Error(i(435,n.tag))}return mf(e,r,a),Kd(),!1}if(N)return t=Lo.current,t===null?(r!==ma&&(t=Error(i(423),{cause:r}),xa(Xi(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=Xi(r,n),a=Mc(e.stateNode,r,a),Eo(e,a),Y!==4&&(Y=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==ma&&(e=Error(i(422),{cause:r}),xa(Xi(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=Xi(o,n),fd===null?fd=[o]:fd.push(o),Y!==4&&(Y=2),t===null)return!0;r=Xi(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=Mc(n.stateNode,r,e),Eo(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(yd===null||!yd.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=Nc(a),Pc(a,e,n,r),Eo(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Ic=Error(i(461)),B=!1;function Lc(e,t,n,r){t.child=e===null?yo(t,null,n,r):vo(t,e.child,n,r)}function Rc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return ja(t),r=rs(e,t,n,o,a,i),s=ss(),e!==null&&!B?(cs(e,t,i),fl(e,t,i)):(N&&s&&ca(t),t.flags|=1,Lc(e,t,r,i),t.child)}function zc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!Vi(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,Bc(e,t,a,r,i)):(e=Wi(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!pl(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Xr:n,n(o,r)&&e.ref===t.ref)return fl(e,t,i)}return t.flags|=1,e=Hi(a,r),e.ref=t.ref,e.return=t,t.child=e}function Bc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Xr(a,r)&&e.ref===t.ref){if(B=!1,t.pendingProps=r=a,pl(e,i))e.flags&131072&&(B=!0);else return t.lanes=e.lanes,fl(e,t,i)}}return Jc(e,t,n,r,i)}function Vc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return Uc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&$a(t,a===null?null:a.cachePool),a===null?Fo():Po(t,a),Vo(t);else return r=t.lanes=536870912,Uc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&$a(t,null),Fo(),Ho()):($a(t,a.cachePool),Po(t,a),Ho(),t.memoizedState=null);return Lc(e,t,i,n),t.child}function Hc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Uc(e,t,n,r,i){var a=Qa();return a=a===null?null:{parent:P._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&$a(t,null),Fo(),Vo(t),e!==null&&ka(e,t,r,!0),t.childLanes=i,null}function Wc(e,t){return t=rl({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Gc(e,t,n){return vo(t,e.child,null,n),e=Wc(t,t.pendingProps),e.flags|=2,Uo(t),t.memoizedState=null,e}function Kc(e,t,n){var r=t.pendingProps,a=!!(t.flags&128);if(t.flags&=-129,e===null){if(N){if(r.mode===`hidden`)return e=Wc(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Hc(null,e);if(Bo(t),(e=M)?(e=am(e,pa),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ra===null?null:{id:ia,overflow:aa},retryLane:536870912,hydrationErrors:null},n=qi(e),n.return=t,t.child=n,da=t,M=null)):e=null,e===null)throw ha(t);return t.lanes=536870912,null}return Wc(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(Bo(t),a){if(t.flags&256)t.flags&=-257,t=Gc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558))}else if(B||ka(e,t,n,!1),a=(n&e.childLanes)!==0,B||a){if(Mo.current===null){if(r=G,r!==null&&(s=Et(r,n),s!==0&&s!==o.retryLane))throw o.retryLane=s,Fi(e,s),Pd(r,e,s),Ic;Kd()}t=Gc(e,t,n)}else e=o.treeContext,M=lm(s.nextSibling),da=t,N=!0,fa=null,pa=!1,e!==null&&ua(t,e),t=Wc(t,r),t.flags|=134221824;return t}return e=Hi(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function qc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Jc(e,t,n,r,i){return ja(t),n=rs(e,t,n,r,void 0,i),r=ss(),e!==null&&!B?(cs(e,t,i),fl(e,t,i)):(N&&r&&ca(t),t.flags|=1,Lc(e,t,n,i),t.child)}function Yc(e,t,n,r,i,a){return ja(t),t.updateQueue=null,n=as(t,r,n,i),is(e),r=ss(),e!==null&&!B?(cs(e,t,a),fl(e,t,a)):(N&&r&&ca(t),t.flags|=1,Lc(e,t,n,a),t.child)}function Xc(e,t,n,r,i){if(ja(t),t.stateNode===null){var a=Ri,o=n.contextType;typeof o==`object`&&o&&(a=Ma(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=Cc,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},xo(t),o=n.contextType,a.context=typeof o==`object`&&o?Ma(o):Ri,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(Sc(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&Cc.enqueueReplaceState(a,a.state,null),ko(t,r,a,i),Oo(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=Ec(n,s);a.props=c;var l=a.context,u=n.contextType;o=Ri,typeof u==`object`&&u&&(o=Ma(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&Tc(t,a,r,o),bo=!1;var f=t.memoizedState;a.state=f,ko(t,r,a,i),Oo(),l=t.memoizedState,s||f!==l||bo?(typeof d==`function`&&(Sc(t,n,d,r),l=t.memoizedState),(c=bo||wc(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,So(e,t),o=t.memoizedProps,u=Ec(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=Ri,typeof l==`object`&&l&&(c=Ma(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&Tc(t,a,r,c),bo=!1,f=t.memoizedState,a.state=f,ko(t,r,a,i),Oo();var p=t.memoizedState;o!==d||f!==p||bo||e!==null&&e.dependencies!==null&&Aa(e.dependencies)?(typeof s==`function`&&(Sc(t,n,s,r),p=t.memoizedState),(u=bo||wc(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&Aa(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,qc(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=vo(t,e.child,null,i),t.child=vo(t,null,n,i)):Lc(e,t,n,i),t.memoizedState=a.state,e=t.child):e=fl(e,t,i),e}function Zc(e,t,n,r){return ya(),t.flags|=256,Lc(e,t,n,r),t.child}var Qc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function $c(e){return{baseLanes:e,cachePool:eo()}}function el(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=ud),e}function tl(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(Wo.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(N){if(i?zo(t):Ho(),(e=M)?(e=am(e,pa),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ra===null?null:{id:ia,overflow:aa},retryLane:536870912,hydrationErrors:null},n=qi(e),n.return=t,t.child=n,da=t,M=null)):e=null,e===null)throw ha(t);return t.lanes=sm(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(Ho(),i=t.mode,a=rl({mode:`hidden`,children:a},i),r=Gi(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=$c(n),r.childLanes=el(e,o,n),t.memoizedState=Qc,Hc(null,r)):(zo(t),nl(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return al(e,t,a,o,r,c,s,n)}return i?(Ho(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=Hi(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&1206910976,c===null?(i=Gi(i,a,n,null),i.flags|=2):i=Hi(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,Hc(null,r),r=t.child,i=e.child.memoizedState,i===null?i=$c(n):(a=i.cachePool,a===null?a=eo():(s=P._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=el(e,o,n),t.memoizedState=Qc,Hc(e.child,r)):(zo(t),n=e.child,e=n.sibling,n=Hi(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function nl(e,t){return t=rl({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function rl(e,t){return e=Bi(22,e,null,t),e.lanes=0,e}function il(e,t,n){return vo(t,e.child,null,n),e=nl(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function al(e,t,n,r,a,o,s,c){if(n)return t.flags&256?(zo(t),t.flags&=-257,il(e,t,c)):t.memoizedState===null?(Ho(),o=a.fallback,s=t.mode,a=rl({mode:`visible`,children:a.children},s),o=Gi(o,s,c,null),o.flags|=2,a.return=t,o.return=t,a.sibling=o,t.child=a,vo(t,e.child,null,c),a=t.child,a.memoizedState=$c(c),a.childLanes=el(e,r,c),t.memoizedState=Qc,Hc(null,a)):(Ho(),t.child=e.child,t.flags|=128,null);if(zo(t),sm(o)){if(r=o.nextSibling&&o.nextSibling.dataset,r)var l=r.dgst;return r=l,r!==``&&(a=Error(i(419)),a.stack=``,a.digest=r,xa({value:a,source:null,stack:null})),il(e,t,c)}if(B||ka(e,t,c,!1),r=(c&e.childLanes)!==0,B||r){if(Mo.current!==null)return il(e,t,c);if(r=G,r!==null&&(a=Et(r,c),a!==0&&a!==s.retryLane))throw s.retryLane=a,Fi(e,a),Pd(r,e,a),Ic;return om(o)||Kd(),il(e,t,c)}return om(o)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,M=lm(o.nextSibling),da=t,N=!0,fa=null,pa=!1,e!==null&&ua(t,e),t=nl(t,a.children),t.flags|=134221824,t)}function ol(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Da(e.return,t,n)}function sl(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&qo(n)===null&&(t=e),e=e.sibling}return t}function cl(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function ll(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function ul(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=Wo.current;if(t.flags&128)return Go(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,Go(t,o),i===`backwards`&&e!==null?(ll(e),Lc(e,t,r,n),ll(e)):Lc(e,t,r,n),r=N?ea:0,!s&&e!==null&&e.flags&128)a:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&ol(e,n,t);else if(e.tag===19)ol(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break a;for(;e.sibling===null;){if(e.return===null||e.return===t)break a;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:n=sl(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,ll(t)),cl(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&qo(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}cl(t,!0,n,null,a,r);break;case`together`:cl(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:n=sl(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),cl(t,!1,i,n,a,r)}return t.child}function dl(e,t,n){var r=t.pendingProps;return Ta(t,t.type,r.value),Lc(e,t,r.children,n),t.child}function fl(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),sd|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(ka(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=Hi(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Hi(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function pl(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&Aa(e)))}function ml(e,t,n){switch(t.tag){case 3:Pe(t,t.stateNode.containerInfo),Ta(t,P,e.memoizedState.cache),ya();break;case 27:case 5:Ie(t);break;case 4:Pe(t,t.stateNode.containerInfo);break;case 10:Ta(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Bo(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return zo(t),t.flags|=128,null;r=ka(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?tl(e,t,n):(zo(t),e=fl(e,t,n),e===null?null:e.sibling)}zo(t);break;case 19:if(t.flags&128)return ul(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(ka(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return ul(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Go(t,Wo.current),r)break;return null;case 22:return t.lanes=0,Vc(e,t,n,t.pendingProps);case 24:Ta(t,P,e.memoizedState.cache)}return fl(e,t,n)}function hl(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)B=!0;else{if(!pl(e,n)&&!(t.flags&128))return B=!1,ml(e,t,n);B=!!(e.flags&131072)}}else B=!1,N&&t.flags&1048576&&sa(t,ea,t.index);switch(t.lanes=0,t.tag){case 16:a:{var r=t.pendingProps;if(e=so(t.elementType),t.type=e,typeof e==`function`)Vi(e)?(r=Ec(e,r),t.tag=1,t=Xc(null,t,e,r,n)):(t.tag=0,t=Jc(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===ue){t.tag=11,t=Rc(null,t,e,r,n);break a}if(a===pe){t.tag=14,t=zc(null,t,e,r,n);break a}if(a===T){t.tag=10,t.type=e,t=dl(null,t,n);break a}}throw t=Ce(e)||e,Error(i(306,t,``))}}return t;case 0:return Jc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=Ec(r,t.pendingProps),Xc(e,t,r,a,n);case 3:a:{if(Pe(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,So(e,t),ko(t,r,null,n);var s=t.memoizedState;if(r=s.cache,Ta(t,P,r),r!==o.cache&&Oa(t,[P],n,!0),Oo(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=Zc(e,t,r,n);break a}if(r!==a){a=Xi(Error(i(424)),t),xa(a),t=Zc(e,t,r,n);break a}switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName===`HTML`?e.ownerDocument.body:e}for(M=lm(e.firstChild),da=t,N=!0,fa=null,pa=!0,n=yo(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling}else{if(ya(),r===a){t=fl(e,t,n);break a}Lc(e,t,r,n)}t=t.child}return t;case 26:return qc(e,t),e===null?(n=Nm(t.type,null,t.pendingProps,null))?t.memoizedState=n:N||(t.stateNode=fp(t.type,t.pendingProps,Me.current,t)):t.memoizedState=Nm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Ie(t),e===null&&N&&(r=t.stateNode=hm(t.type,t.pendingProps,Me.current),da=t,pa=!0,a=M,Sp(t.type)?(um=a,M=lm(r.firstChild)):M=a),Lc(e,t,t.pendingProps.children,n),qc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&N&&((a=r=M)&&(r=rm(r,t.type,t.pendingProps,pa),r===null?a=!1:(t.stateNode=r,da=t,M=lm(r.firstChild),pa=!1,a=!0)),a||ha(t)),Ie(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,pp(a,o)?r=null:s!==null&&pp(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=rs(e,t,os,null,null,n),sh._currentValue=a),qc(e,t),Lc(e,t,r,n),t.child;case 6:return e===null&&N&&((e=n=M)&&(n=im(n,t.pendingProps,pa),n===null?e=!1:(t.stateNode=n,da=t,M=null,e=!0)),e||ha(t)),null;case 13:return tl(e,t,n);case 4:return Pe(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=vo(t,null,r,n):Lc(e,t,r,n),t.child;case 11:return Rc(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,qc(e,t),Lc(e,t,r,n),t.child;case 8:return Lc(e,t,t.pendingProps.children,n),t.child;case 12:return Lc(e,t,t.pendingProps.children,n),t.child;case 10:return dl(e,t,n);case 9:return a=t.type._context,r=t.pendingProps.children,ja(t),a=Ma(a),r=r(a),t.flags|=1,Lc(e,t,r,n),t.child;case 14:return zc(e,t,t.type,t.pendingProps,n);case 15:return Bc(e,t,t.type,t.pendingProps,n);case 19:return ul(e,t,n);case 31:return Kc(e,t,n);case 22:return Vc(e,t,n,t.pendingProps);case 24:return ja(t),r=Ma(P),e===null?(a=Qa(),a===null&&(a=G,o=Ra(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},xo(t),Ta(t,P,a)):((e.lanes&n)!==0&&(So(e,t),ko(t,null,null,n),Oo()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,Ta(t,P,r),r!==a.cache&&Oa(t,[P],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),Ta(t,P,r))),Lc(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=t.pendingProps,r.name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:N&&ca(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:qc(e,t),Lc(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function gl(e){e.flags|=4}function _l(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?Jm(t,r):Jm(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(Ud())e.flags|=8192;else throw co=io,no}}else e.flags&=-16777217}function vl(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Ym(t)){if(Ud())e.flags|=8192;else throw co=io,no}}function yl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:bt(),e.lanes|=t,dd|=t)}function bl(e,t){if(!N)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function V(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&1206910976,r|=i.flags&1206910976,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function xl(e,t,n){var r=t.pendingProps;switch(la(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return V(t),null;case 1:return V(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),Ea(P),Fe(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(va(t)?gl(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,ba())),V(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(gl(t),o===null?(V(t),_l(t,a,null,r,n)):(V(t),vl(t,o))):o?o===e.memoizedState?(V(t),t.flags&=-16777217):(gl(t),V(t),vl(t,o)):(e=e.memoizedProps,e!==r&&gl(t),V(t),_l(t,a,e,r,n)),null;case 27:if(Le(t),n=Me.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&gl(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return V(t),t.subtreeFlags&=-33554433,null}e=Ae.current,va(t)?ga(t,e):(e=hm(a,r,n),t.stateNode=e,gl(t))}return V(t),t.subtreeFlags&=-33554433,null;case 5:if(Le(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&gl(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return V(t),t.subtreeFlags&=-33554433,null}if(o=Ae.current,va(t))ga(t,o);else{var s=lp(Me.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[Mt]=t,o[Nt]=r;a:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break a;for(;s.sibling===null;){if(s.return===null||s.return===t)break a;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=o;a:switch(np(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break a;case`img`:r=!0;break a;default:r=!1}r&&gl(t)}}return V(t),t.subtreeFlags&=-33554433,_l(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&gl(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=Me.current,va(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,a=da,a!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[Mt]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||ep(e.nodeValue,n)),e||ha(t,!0)}else e=lp(e).createTextNode(r),e[Mt]=t,t.stateNode=e}return V(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=va(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(557));e[Mt]=t}else ya(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;V(t),e=!1}else n=ba(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Uo(t),t):(Uo(t),null);if(t.flags&128)throw Error(i(558))}return V(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=va(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,a=a===null?null:a.dehydrated,!a)throw Error(i(317));a[Mt]=t}else ya(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;V(t),a=!1}else a=ba(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(Uo(t),t):(Uo(t),null)}return Uo(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),yl(t,t.updateQueue),V(t),null);case 4:return Fe(),e===null&&Wf(t.stateNode.containerInfo),t.flags|=67108864,V(t),null;case 10:return Ea(t.type),V(t),null;case 19:if(Ko(t),r=t.memoizedState,r===null)return V(t),null;if(a=!!(t.flags&128),o=r.rendering,o===null){if(a)bl(r,!1);else{if(Y!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=qo(e),o!==null){for(t.flags|=128,bl(r,!1),e=o.updateQueue,t.updateQueue=e,yl(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Ui(n,e),n=n.sibling;return Go(t,Wo.current&1|2),N&&oa(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Xe()>_d&&(t.flags|=128,a=!0,bl(r,!1),t.lanes=4194304)}}else{if(!a){if(e=qo(o),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,yl(t,e),bl(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!o.alternate&&!N)return V(t),null}else 2*Xe()-r.renderingStartTime>_d&&n!==536870912&&(t.flags|=128,a=!0,bl(r,!1),t.lanes=4194304)}r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e===null?t.child=o:e.sibling=o,r.last=o)}if(r.tail!==null){e=r.tail;a:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break a}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Xe(),e.sibling=null,o=Wo.current,o=a?o&1|2:o&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||N?Go(t,o):(n=o,O(Lo,t),O(Wo,n),Ro===null&&(Ro=t)),N&&oa(t,r.treeForkCount),e}return V(t),null;case 22:case 23:return Uo(t),Io(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(V(t),t.subtreeFlags&6&&(t.flags|=8192)):V(t),n=t.updateQueue,n!==null&&yl(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&ke(Za),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Ea(P),V(t),null;case 25:return null;case 30:return t.flags|=33554432,V(t),null}throw Error(i(156,t.tag))}function Sl(e,t){switch(la(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Ea(P),Fe(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Le(t),null;case 31:if(t.memoizedState!==null){if(Uo(t),t.alternate===null)throw Error(i(340));ya()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Uo(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));ya()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Ko(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Fe(),null;case 10:return Ea(t.type),null;case 22:case 23:return Uo(t),Io(),e!==null&&ke(Za),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Ea(P),null;case 25:return null;default:return null}}function Cl(e,t){switch(la(t),t.tag){case 3:Ea(P),Fe();break;case 26:case 27:case 5:Le(t);break;case 4:Fe();break;case 31:t.memoizedState!==null&&Uo(t);break;case 13:Uo(t);break;case 19:Ko(t);break;case 10:Ea(t.type);break;case 22:case 23:Uo(t),Io(),e!==null&&ke(Za);break;case 24:Ea(P)}}function wl(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function Tl(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function El(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{jo(t,n)}catch(t){Z(e,e.return,t)}}}function Dl(e,t,n){n.props=Ec(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function Ol(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=Ti(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=Pp(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new Fp(e);h(e.child,!1,Qp,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function kl(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}}function Al(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)em(e.stateNode,t[n])}function jl(e){for(var t=e.return;t!==null&&(Pl(t)&&em(e.stateNode,t.stateNode),!Nl(t));)t=t.return}function Ml(e){for(var t=e.return;t!==null&&(Pl(t)&&tm(e.stateNode,t.stateNode),!Nl(t));)t=t.return}function Nl(e){return e.tag===5||e.tag===3||e.tag===27}function Pl(e){return e&&e.tag===7&&e.stateNode!==null}function Fl(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{a:switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break a;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function Il(e,t,n){try{var r=e.stateNode;ip(r,e.type,n,t),r[Nt]=t}catch(t){Z(e,e.return,t)}}function Ll(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Sp(e.type)||e.tag===4}function Rl(e){a:for(;;){for(;e.sibling===null;){if(e.return===null||Ll(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Sp(e.type)||e.flags&2||e.child===null||e.tag===4)continue a;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function zl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(i),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=On)),Al(e,r),k=!0;else if(i!==4&&(i===27&&(Al(e,r),r=null,Sp(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(zl(e,t,n,r),e=e.sibling;e!==null;)zl(e,t,n,r),e=e.sibling}function Bl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),Al(e,r),k=!0;else if(i!==4&&(i===27&&(Al(e,r),r=null,Sp(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Bl(e,t,n,r),e=e.sibling;e!==null;)Bl(e,t,n,r),e=e.sibling}function Vl(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);np(t,r,n),t[Mt]=e,t[Nt]=n}catch(t){Z(e,e.return,t)}}var Hl=!1,Ul=null;function Wl(e){(e.tag===30||e.subtreeFlags&33554432)&&(Hl=!0)}var Gl=null;function Kl(){var e=Gl;return Gl=null,e}var ql=0;function Jl(e,t,n,r,i){return ql=0,Yl(e.child,t,n,r,i)}function Yl(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=Op(o);r.push(s),s.view&&(a=!0)}else a||Op(o).view&&(a=!0);Hl=!0,Tp(o,ql===0?t:t+`_`+ql,n),ql++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&i||Yl(e.child,t,n,r,i)&&(a=!0));e=e.sibling}return a}function Xl(e,t){for(;e!==null;)e.tag===5?Ep(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||Xl(e.child,t)),e=e.sibling}function Zl(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Zl(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(i(544));var n=t.name;t=Di(t.default,t.share),t!==`none`&&(Jl(e,n,t,null,!1)||Xl(e.child,!1))}e=e.sibling}}function Ql(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=Ti(r,n),a=Di(r.default,n.paired?r.share:r.enter);a===`none`?Zl(e):Jl(e,i,a,null,!1)?(Zl(e),n.paired||t||Nd(e,r.onEnter)):Xl(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Ql(e,t),e=e.sibling;else Zl(e)}function $l(e){if(Ul!==null&&Ul.size!==0){var t=Ul;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=Di(n.default,n.share);if(a!==`none`&&(Jl(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,Nd(e,n.onShare)):Xl(e.child,!1)),t.delete(r),t.size===0)break}}}$l(e)}e=e.sibling}}}function eu(e){if(e.tag===30){var t=e.memoizedProps,n=Ti(t,e.stateNode),r=Ul===null?void 0:Ul.get(n),i=Di(t.default,r===void 0?t.exit:t.share);i!==`none`&&(Jl(e,n,i,null,!1)?r===void 0?Nd(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,Ul.delete(n),Nd(e,t.onShare)):Xl(e.child,!1)),Ul!==null&&$l(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)eu(e),e=e.sibling;else Ul!==null&&$l(e)}function tu(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Ti(t,e.stateNode);t=Di(t.default,t.update),e.flags&=-5,t!==`none`&&Jl(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&tu(e);e=e.sibling}}function nu(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,Xl(e.child,!1))}nu(e)}e=e.sibling}}function ru(e){if(e.tag===30)e.stateNode.paired=null,Xl(e.child,!1),nu(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)ru(e),e=e.sibling;else nu(e)}function iu(e){for(e=e.child;e!==null;)e.tag===30?Xl(e.child,!1):e.subtreeFlags&33554432&&iu(e),e=e.sibling}function au(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&ql<a.length){var l=a[ql],u=Op(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&Tp(c,ql===0?n:n+`_`+ql,i),s&&e.flags&4||(Gl===null&&(Gl=[]),Gl.push(c,ql===0?r:r+`_`+ql,t.memoizedProps)),ql++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:au(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function ou(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=Ti(n,r),a=Di(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(kp)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;ql=0,i=au(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||Nd(e,n.onUpdate))}else e.subtreeFlags&33554432&&ou(e,t);e=e.sibling}}var su=!1,H=!1,cu=!1,lu=!1,uu=typeof WeakSet==`function`?WeakSet:Set,du=null,fu=!1,pu=!1,mu=!1,hu=!1;function gu(e,t,n){if(e=e.containerInfo,sp=gh,e=ti(e),ni(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else a:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break a}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;b:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break b;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(cp={focusedElem:e,selectionRange:r},gh=!1,n=(n&335544064)===n,du=t,t=n?9270:1024;du!==null;){if(e=du,n&&(r=e.deletions,r!==null))for(a=0;a<r.length;a++)n&&eu(r[a]);if(e.alternate===null&&e.flags&2)n&&Wl(e),_u(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&eu(r),_u(n);continue}if(r!==null&&r.memoizedState!==null){n&&Wl(e),_u(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,du=r):(n&&tu(e),_u(n))}}Ul=null}function _u(e){for(;du!==null;){var t=du,n=e,r=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(a&1024&&r!==null){n=void 0,a=r.memoizedProps,r=r.memoizedState;var o=t.stateNode;try{var s=Ec(t.type,a);n=o.getSnapshotBeforeUpdate(s,r),o.__reactInternalSnapshotBeforeUpdate=n}catch(e){Z(t,t.return,e)}}break;case 3:if(a&1024){if(r=t.stateNode.containerInfo,n=r.nodeType,n===9)nm(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:nm(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=Ti(r.memoizedProps,r.stateNode),a=t.memoizedProps,a=Di(a.default,a.update),a!==`none`&&Jl(r,n,a,r.memoizedState=[],!0));break;default:if(a&1024)throw Error(i(163))}if(r=t.sibling,r!==null){r.return=t.return,du=r;break}du=t.return}}function vu(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Lu(e,n),r&4&&wl(5,n);break;case 1:if(Lu(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=Ec(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}}r&64&&El(n),r&512&&Ol(n,n.return);break;case 3:if(Lu(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{jo(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&Vl(n);case 26:case 5:Lu(e,n),t===null&&r&4&&Fl(n),r&512&&Ol(n,n.return);break;case 12:Lu(e,n);break;case 31:Lu(e,n),r&4&&Eu(e,n);break;case 13:Lu(e,n),r&4&&Du(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=_f.bind(null,n),cm(e,n))));break;case 22:if(r=n.memoizedState!==null||su,!r){var a=t!==null&&t.memoizedState!==null||H;t=su,i=H,su=r,(H=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),zu(e,n,r)):Lu(e,n),su=t,H=i}break;case 30:Lu(e,n),r&512&&Ol(n,n.return);break;case 7:r&512&&Ol(n,n.return);default:Lu(e,n)}}function yu(e,t){for(e=e.child;e!==null;)bu(e,t),e=e.sibling}function bu(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){Z(e,e.return,t)}xu(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,k=!0}catch(t){Z(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?wp(s,!0):wp(e.stateNode,!1)}catch(t){Z(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&yu(e,t);break;default:yu(e,t)}}function xu(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){a:{var n=e,r=t;switch(n.tag){case 4:bu(n,r);break a;case 22:n.memoizedState===null&&xu(n,r);break a;default:xu(n,r)}}e=e.sibling}}function Su(e){var t=e.alternate;t!==null&&(e.alternate=null,Su(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Vt(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var U=null,Cu=!1;function wu(e,t,n){for(n=n.child;n!==null;)Tu(e,t,n),n=n.sibling}function Tu(e,t,n){if(ot&&typeof ot.onCommitFiberUnmount==`function`)try{ot.onCommitFiberUnmount(at,n)}catch{}switch(n.tag){case 26:H||kl(n,t),wu(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!H&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:H||kl(n,t),Ml(n);var r=U,i=Cu;Sp(n.type)&&(U=n.stateNode,Cu=!1),wu(e,t,n),gm(n.stateNode,n.type,n.memoizedProps),U=r,Cu=i;break;case 5:H||kl(n,t),Ml(n);case 6:if(n.tag===6&&Ml(n),r=U,i=Cu,U=null,wu(e,t,n),U=r,Cu=i,U!==null){if(Cu)try{(U.nodeType===9?U.body:U.nodeName===`HTML`?U.ownerDocument.body:U).removeChild(n.stateNode),k=!0}catch(e){Z(n,t,e)}else try{U.removeChild(n.stateNode),k=!0}catch(e){Z(n,t,e)}}break;case 18:U!==null&&(Cu?(e=U,Cp(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Hh(e)):Cp(U,n.stateNode));break;case 4:r=U,i=Cu,U=n.stateNode.containerInfo,Cu=!0,wu(e,t,n),U=r,Cu=i;break;case 0:case 11:case 14:case 15:Tl(2,n,t),H||Tl(4,n,t),wu(e,t,n);break;case 1:H||(kl(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&Dl(n,t,r)),wu(e,t,n);break;case 21:wu(e,t,n);break;case 22:H=(r=H)||n.memoizedState!==null,wu(e,t,n),H=r;break;case 30:kl(n,t),wu(e,t,n);break;case 7:H||kl(n,t),wu(e,t,n);break;default:wu(e,t,n)}}function Eu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Hh(e)}catch(e){Z(t,t.return,e)}}}function Du(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Hh(e)}catch(e){Z(t,t.return,e)}}function Ou(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new uu),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new uu),t;default:throw Error(i(435,e.tag))}}function ku(e,t){var n=Ou(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=vf.bind(null,e,t);t.then(r,r)}})}function Au(e,t,n){var r=t.deletions;if(r!==null)for(var a=0;a<r.length;a++){var o=r[a],s=e,c=t,l=c;a:for(;l!==null;){switch(l.tag){case 27:if(Sp(l.type)){U=l.stateNode,Cu=!1;break a}break;case 5:U=l.stateNode,Cu=!1;break a;case 3:case 4:U=l.stateNode.containerInfo,Cu=!0;break a}l=l.return}if(U===null)throw Error(i(160));Tu(s,c,o),U=null,Cu=!1,s=o.alternate,s!==null&&(s.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Mu(t,e,n),t=t.sibling}var ju=null;function Mu(e,t,n){var r=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(r=e.updateQueue,r=r===null?null:r.events,r!==null))for(var o=0;o<r.length;o++){var s=r[o];s.ref.impl=s.nextImpl}Au(t,e,n),Nu(e),a&4&&(Tl(3,e,e.return),wl(3,e),Tl(5,e,e.return));break;case 1:Au(t,e,n),Nu(e),a&512&&(H||r===null||kl(r,r.return)),a&64&&su&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(o=ju,Au(t,e,n),Nu(e),a&512&&(H||r===null||kl(r,r.return)),a&4){if(a=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(su)e.stateNode=fp(e.type,e.memoizedProps,t.containerInfo,e);else{a:{t=e.type,n=e.memoizedProps,a=o.ownerDocument||o;b:switch(t){case`title`:r=a.getElementsByTagName(`title`)[0],(!r||r[zt]||r[Mt]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=a.createElement(t),a.head.insertBefore(r,a.querySelector(`head > title`))),np(r,t,n),r[Mt]=e,Kt(r),t=r;break a;case`link`:if(o=Gm(`link`,`href`,a).get(t+(n.href||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(s,1);break b}}r=a.createElement(t),np(r,t,n),a.head.appendChild(r);break;case`meta`:if(o=Gm(`meta`,`content`,a).get(t+(n.content||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){o.splice(s,1);break b}}r=a.createElement(t),np(r,t,n),a.head.appendChild(r);break;default:throw Error(i(468,t))}r[Mt]=e,Kt(r),t=r}e.stateNode=t}}else su||Km(o,e.type,e.stateNode)}else e.stateNode=Bm(o,n,e.memoizedProps)}else a===n?n===null&&e.stateNode!==null&&Il(e,e.memoizedProps,r.memoizedProps):(a===null?(t=r.stateNode,t===null||H||t.parentNode.removeChild(t)):a.count--,n===null?su||Km(o,e.type,e.stateNode):Bm(o,n,e.memoizedProps))}break;case 27:Au(t,e,n),Nu(e),a&512&&(H||r===null||kl(r,r.return)),r!==null&&a&4&&Il(e,e.memoizedProps,r.memoizedProps);break;case 5:if(o=cu,cu=!1,Au(t,e,n),cu=o,Nu(e),a&512&&(H||r===null||kl(r,r.return)),e.flags&32){t=e.stateNode;try{bn(t,``),k=!0}catch(t){Z(e,e.return,t)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,Il(e,t,r===null?t:r.memoizedProps)),a&1024&&(lu=!0);break;case 6:if(Au(t,e,n),Nu(e),a&4){if(e.stateNode===null)throw Error(i(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,k=!0}catch(t){Z(e,e.return,t)}}break;case 3:if(k=!1,Wm=null,o=ju,ju=bm(t.containerInfo),Au(t,e,n),ju=o,Nu(e),a&4&&r!==null&&r.memoizedState.isDehydrated)try{Hh(t.containerInfo)}catch(t){Z(e,e.return,t)}lu&&(lu=!1,Pu(e)),k=!1;break;case 4:a=cu,cu=su,r=nn(),o=ju,ju=bm(e.stateNode.containerInfo),Au(t,e,n),Nu(e),ju=o,k&&pu&&(mu=!0),k=r,cu=a;break;case 12:Au(t,e,n),Nu(e);break;case 31:Au(t,e,n),Nu(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ku(e,t)));break;case 13:Au(t,e,n),Nu(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(hd=Xe()),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ku(e,t)));break;case 22:o=e.memoizedState!==null,s=r!==null&&r.memoizedState!==null;var c=su,l=H,u=cu;su=c||o,cu=u||o,H=l||s,Au(t,e,n),H=l,cu=u,su=c,Nu(e),a&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||r===null||s||su||H||(t=s||H,n=su,r=H,su=o||su,H=t,Ru(e,2),su=n,H=r),!o&&cu||yu(e,o)),a&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,ku(e,n))));break;case 19:Au(t,e,n),Nu(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ku(e,t)));break;case 30:a&512&&(H||r===null||kl(r,r.return)),a=nn(),o=pu,s=(n&335544064)===n,c=e.memoizedProps,pu=s&&Di(c.default,c.update)!==`none`,Au(t,e,n),Nu(e),s&&r!==null&&k&&(e.flags|=4),pu=o,k=a;break;case 21:break;case 7:a&512&&(H||r===null||kl(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:Au(t,e,n),Nu(e)}}function Nu(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Ll(r)){n=r;break}r=r.return}r=null;for(var a=e.return;a!==null;){if(Pl(a)){var o=a.stateNode;r===null?r=[o]:r.push(o)}if(Nl(a))break;a=a.return}var s=r;if(n==null)throw Error(i(160));switch(n.tag){case 27:var c=n.stateNode;Bl(e,Rl(e),c,s);break;case 5:var l=n.stateNode;n.flags&32&&(bn(l,``),n.flags&=-33),Bl(e,Rl(e),l,s);break;case 3:case 4:var u=n.stateNode.containerInfo;zl(e,Rl(e),u,s);break;default:throw Error(i(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Pu(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Pu(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,gh=!0,t.reset(),gh=!1),e=e.sibling}}function Fu(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Iu(t,e),t=t.sibling;else ou(t,!1)}function Iu(e,t){var n=e.alternate;if(n===null)Ql(e,!1);else switch(e.tag){case 3:if(hu=fu=!1,Kl(),Fu(t,e),!fu&&!mu){if(e=Gl,e!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];Ep(n,e[r+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),hu=!0}Gl=null;break;case 5:Fu(t,e);break;case 4:r=fu,fu=!1,Fu(t,e),fu&&(mu=!0),fu=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?Fu(t,e):Ql(e,!1));break;case 30:r=fu,i=Kl(),fu=!1,Fu(t,e),fu&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=Ti(a,o),o=Ti(n.memoizedProps,o);var s=Di(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,ql=0,t=au(e,n,t,o,s,a,!0),ql!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(Nd(e,e.memoizedProps.onUpdate),Gl=i):i!==null&&(i.push.apply(i,Gl),Gl=i),fu=e.flags&32?!0:r;break;default:Fu(t,e)}}function Lu(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)vu(e,t.alternate,t),t=t.sibling}function Ru(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:Tl(4,n,n.return),Ru(n,r);break;case 1:kl(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&Dl(n,n.return,i),Ru(n,r);break;case 27:r&2&&gm(n.stateNode,n.type,n.memoizedProps);case 5:kl(n,n.return),n.tag!==5&&n.tag!==27||Ml(n),Ru(n,r);break;case 6:Ml(n);break;case 26:kl(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||H||i.parentNode.removeChild(i),Ru(n,r);break;case 22:n.memoizedState===null&&Ru(n,r);break;case 30:kl(n,n.return),Ru(n,r);break;case 7:kl(n,n.return);default:Ru(n,r)}e=e.sibling}}function zu(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:zu(i,a,n),wl(4,a);break;case 1:if(zu(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)Ao(l[i],c)}catch(e){Z(r,r.return,e)}}s&&o&64&&El(a),Ol(a,a.return);break;case 27:n&2&&Vl(a);case 5:a.tag!==5&&a.tag!==27||jl(a),zu(i,a,n),s&&r===null&&o&4&&Fl(a),Ol(a,a.return);break;case 6:jl(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||su||Km(bm(c.ownerDocument),a.type,c),zu(i,a,n),s&&r===null&&o&4&&Fl(a),Ol(a,a.return);break;case 12:zu(i,a,n);break;case 31:zu(i,a,n),s&&o&4&&Eu(i,a);break;case 13:zu(i,a,n),s&&o&4&&Du(i,a);break;case 22:a.memoizedState===null&&zu(i,a,n),Ol(a,a.return);break;case 30:zu(i,a,n),Ol(a,a.return);break;case 7:Ol(a,a.return);default:zu(i,a,n)}t=t.sibling}}function Bu(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&za(n))}function Vu(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&za(e))}function Hu(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)Uu(e,t,n,r),t=t.sibling;else i&&iu(t)}function Uu(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&ru(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:Hu(e,t,n,r),a&2048&&wl(9,t);break;case 1:Hu(e,t,n,r);break;case 3:Hu(e,t,n,r),i&&hu&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,e.style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&za(a)));break;case 12:if(a&2048){Hu(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else Hu(e,t,n,r);break;case 31:Hu(e,t,n,r);break;case 13:Hu(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&ru(t),o._visibility&2?Hu(e,t,n,r):(o._visibility|=2,Wu(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&ru(s),o._visibility&2?Hu(e,t,n,r):Gu(e,t)),a&2048&&Bu(s,t);break;case 24:Hu(e,t,n,r),a&2048&&Vu(t.alternate,t);break;case 30:i&&(a=t.alternate,a!==null&&(Xl(a.child,!0),Xl(t.child,!0))),Hu(e,t,n,r);break;default:Hu(e,t,n,r)}}function Wu(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Wu(a,o,s,c,i),wl(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Wu(a,o,s,c,i)):u._visibility&2?Wu(a,o,s,c,i):Gu(a,o),i&&l&2048&&Bu(o.alternate,o);break;case 24:Wu(a,o,s,c,i),i&&l&2048&&Vu(o.alternate,o);break;default:Wu(a,o,s,c,i)}t=t.sibling}}function Gu(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Gu(n,r),i&2048&&Bu(r.alternate,r);break;case 24:Gu(n,r),i&2048&&Vu(r.alternate,r);break;default:Gu(n,r)}t=t.sibling}}var Ku=8192;function qu(e,t,n){if(e.subtreeFlags&Ku)for(e=e.child;e!==null;)Ju(e,t,n),e=e.sibling}function Ju(e,t,n){switch(e.tag){case 26:qu(e,t,n),e.flags&Ku&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&Zm(n,e)):Qm(n,ju,e.memoizedState,e.memoizedProps));break;case 5:qu(e,t,n),e.flags&Ku&&(e=e.stateNode,(t&335544128)===t&&Zm(n,e));break;case 3:case 4:var r=ju;ju=bm(e.stateNode.containerInfo),qu(e,t,n),ju=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Ku,Ku=16777216,qu(e,t,n),Ku=r):qu(e,t,n));break;case 30:if((e.flags&Ku)!==0&&(r=e.memoizedProps.name,r!=null&&r!==`auto`)){var i=e.stateNode;i.paired=null,Ul===null&&(Ul=new Map),Ul.set(r,i)}qu(e,t,n);break;default:qu(e,t,n)}}function Yu(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Xu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];du=r,$u(r,e)}Yu(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Zu(e),e=e.sibling}function Zu(e){switch(e.tag){case 0:case 11:case 15:Xu(e),e.flags&2048&&Tl(9,e,e.return);break;case 3:Xu(e);break;case 12:Xu(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Qu(e)):Xu(e);break;default:Xu(e)}}function Qu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];du=r,$u(r,e)}Yu(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Tl(8,t,t.return),Qu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Qu(t));break;default:Qu(t)}e=e.sibling}}function $u(e,t){for(;du!==null;){var n=du;switch(n.tag){case 0:case 11:case 15:Tl(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:za(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,du=r;else a:for(n=e;du!==null;){r=du;var i=r.sibling,a=r.return;if(Su(r),r===n){du=null;break a}if(i!==null){i.return=a,du=i;break a}du=a}}}var ed={getCacheForType:function(e){var t=Ma(P),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Ma(P).controller.signal}},td=typeof WeakMap==`function`?WeakMap:Map,W=0,G=null,K=null,q=0,J=0,nd=null,rd=!1,id=!1,ad=!1,od=0,Y=0,sd=0,cd=0,ld=0,ud=0,dd=0,fd=null,pd=null,md=!1,hd=0,gd=0,_d=1/0,vd=null,yd=null,X=0,bd=null,xd=null,Sd=0,Cd=0,wd=null,Td=null,Ed=null,Dd=null,Od=null,kd=0,Ad=null;function jd(){return W&2&&q!==0?q&-q:E.T===null?kt():Pf()}function Md(){if(ud===0){if(!(q&536870912)||N){var e=pt;pt<<=1,!(pt&3932160)&&(pt=262144),ud=e}else ud=536870912}return e=Lo.current,e!==null&&(e.flags|=32),ud}function Nd(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=Pp(Ti(e.memoizedProps,n))),Dd===null&&(Dd=[]),Dd.push(t.bind(null,r))}}function Pd(e,t,n){(e===G&&(J===2||J===9)||e.cancelPendingCommit!==null)&&(Vd(e,0),Rd(e,q,ud,!1)),St(e,n),(!(W&2)||e!==G)&&(e===G&&(!(W&2)&&(cd|=n),Y===4&&Rd(e,q,ud,!1)),Ef(e))}function Fd(e,t,n){if(W&6)throw Error(i(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||_t(e,t),a=r?Yd(e,t):qd(e,t,!0),o=r;do{if(a===0){id&&!r&&Rd(e,t,0,!1);break}if(n=e.current.alternate,o&&!Ld(n)){a=qd(e,t,!1),o=!1;continue}if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;a:{var c=e;a=fd;var l=c.current.memoizedState.isDehydrated;if(l&&(Vd(c,s).flags|=256),s=qd(c,s,!1),s!==2&&s!==6){if(ad&&!l){c.errorRecoveryDisabledLanes|=o,cd|=o,a=4;break a}o=pd,pd=a,o!==null&&(pd===null?pd=o:pd.push.apply(pd,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){Vd(e,0),Rd(e,t,0,!0);break}a:{switch(r=e,o=a,o){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Rd(r,t,ud,!rd);break a;case 2:pd=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=hd+300-Xe(),10<a)){if(Rd(r,t,ud,!rd),gt(r,0,!0)!==0)break a;Sd=t,r.timeoutHandle=gp(Id.bind(null,r,n,pd,vd,md,t,ud,cd,dd,rd,o,`Throttled`,-0,0),a);break a}Id(r,n,pd,vd,md,t,ud,cd,dd,rd,o,null,-0,0)}break}while(1);Ef(e)}function Id(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;if(d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:On},Ul=null,Ju(t,a,d),h&&(m=d,h=e.containerInfo,h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition,h!=null&&(m.count++,m.waitingForViewTransition=!0,m=nh.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?hd-Xe():(a&4194048)===a?gd-Xe():0,m=eh(d,m),m!==null)){Sd=a,e.cancelPendingCommit=m(nf.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),Rd(e,a,o,!l);return}nf(e,t,a,n,r,i,o,s,c,l,u,d)}function Ld(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!Yr(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Rd(e,t,n,r){t=vt(e,t),t&=~ld,t&=~cd,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-ct(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&wt(e,n,t)}function zd(){return W&6?!0:(Df(0,!1),!1)}function Bd(){if(K!==null){if(J===0)var e=K.return;else e=K,wa=Ca=null,ls(e),fo=null,po=0,e=K;for(;e!==null;)Cl(e.alternate,e),e=e.return;K=null}}function Vd(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,_p(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Sd=0,Bd(),G=e,K=n=Hi(e.current,null),q=t,J=0,nd=null,rd=!1,id=_t(e,t),ad=!1,dd=ud=ld=cd=sd=Y=0,pd=fd=null,md=!1,od=vt(e,t),Mi(),n}function Hd(e,t){F=null,E.H=vc,t===to||t===ro?(t=lo(),J=3):t===no?(t=lo(),J=4):J=t===Ic?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,nd=t,K===null&&(Y=1,Ac(e,Xi(t,e.current)))}function Ud(){var e=Lo.current;return e===null?!0:(q&4194048)===q?Ro===null:(q&62914560)===q||q&536870912?e===Ro:!1}function Wd(){var e=E.H;return E.H=vc,e===null?vc:e}function Gd(){var e=E.A;return E.A=ed,e}function Kd(){Y=4,rd||(q&4194048)!==q&&Lo.current!==null||(id=!0),!(sd&134217727)&&!(cd&134217727)||G===null||Rd(G,q,ud,!1)}function qd(e,t,n){var r=W;W|=2;var i=Wd(),a=Gd();(G!==e||q!==t)&&(vd=null,Vd(e,t)),t=!1;var o=Y;a:do try{if(J!==0&&K!==null){var s=K,c=nd;switch(J){case 8:Bd(),o=6;break a;case 3:case 2:case 9:case 6:Lo.current===null&&(t=!0);var l=J;if(J=0,nd=null,$d(e,s,c,l),n&&id){o=0;break a}break;default:l=J,J=0,nd=null,$d(e,s,c,l)}}Jd(),o=Y;break}catch(t){Hd(e,t)}while(1);return t&&e.shellSuspendCounter++,wa=Ca=null,W=r,E.H=i,E.A=a,K===null&&(G=null,q=0,Mi()),o}function Jd(){for(;K!==null;)Zd(K)}function Yd(e,t){var n=W;W|=2;var r=Wd(),a=Gd();G!==e||q!==t?(vd=null,_d=Xe()+500,Vd(e,t)):id=_t(e,t);a:do try{if(J!==0&&K!==null){t=K;var o=nd;b:switch(J){case 1:J=0,nd=null,$d(e,t,o,1);break;case 2:case 9:if(ao(o)){J=0,nd=null,Qd(t);break}t=function(){J!==2&&J!==9||G!==e||(J=7),Ef(e)},o.then(t,t);break a;case 3:J=7;break a;case 4:J=5;break a;case 7:ao(o)?(J=0,nd=null,Qd(t)):(J=0,nd=null,$d(e,t,o,7));break;case 5:var s=null;switch(K.tag){case 26:s=K.memoizedState;case 5:case 27:var c=K;if(s?Ym(s):c.stateNode.complete){J=0,nd=null;var l=c.sibling;if(l!==null)K=l;else{var u=c.return;u===null?K=null:(K=u,ef(u))}break b}}J=0,nd=null,$d(e,t,o,5);break;case 6:J=0,nd=null,$d(e,t,o,6);break;case 8:Bd(),Y=6;break a;default:throw Error(i(462))}}Xd();break}catch(t){Hd(e,t)}while(1);return wa=Ca=null,E.H=r,E.A=a,W=n,K===null?(G=null,q=0,Mi(),Y):0}function Xd(){for(;K!==null&&!Je();)Zd(K)}function Zd(e){var t=hl(e.alternate,e,od);e.memoizedProps=e.pendingProps,t===null?ef(e):K=t}function Qd(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Yc(n,t,t.pendingProps,t.type,void 0,q);break;case 11:t=Yc(n,t,t.pendingProps,t.type.render,t.ref,q);break;case 5:ls(t);var r=t;r===da&&(N?(_a(r),r.tag===5&&r.stateNode!=null&&(M=r.stateNode)):(_a(r),N=!0));default:Cl(n,t),t=K=Ui(t,od),t=hl(n,t,od)}e.memoizedProps=e.pendingProps,t===null?ef(e):K=t}function $d(e,t,n,r){wa=Ca=null,ls(t),fo=null,po=0;var i=t.return;try{if(Fc(e,i,t,n,q)){Y=1,Ac(e,Xi(n,e.current)),K=null;return}}catch(t){if(i!==null)throw K=i,t;Y=1,Ac(e,Xi(n,e.current)),K=null;return}t.flags&32768?(N||r===1?e=!0:id||q&536870912?e=!1:(rd=e=!0,(r===2||r===9||r===3||r===6)&&(r=Lo.current,r!==null&&r.tag===13&&(r.flags|=16384))),tf(t,e)):ef(t)}function ef(e){var t=e;do{if(t.flags&32768){tf(t,rd);return}e=t.return;var n=xl(t.alternate,t,od);if(n!==null){K=n;return}if(t=t.sibling,t!==null){K=t;return}K=t=e}while(t!==null);Y===0&&(Y=5)}function tf(e,t){do{var n=Sl(e.alternate,e);if(n!==null){n.flags&=32767,K=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){K=e;return}K=e=n}while(e!==null);Y=6,K=null}function nf(e,t,n,r,a,o,s,c,l,u,d,f){e.cancelPendingCommit=null;do df();while(X!==0);if(W&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));e===G&&(K=G=null,q=0),xd=t,bd=e,Sd=n,wd=a,Td=r,rf(e,t,n,s,c,l,f)}}function rf(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(Cd=s,s|=ji,Ct(e,n,s,r,i,a),Dd=null,(n&335544064)===n?(Od=Ha(e),r=10262):(Od=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,yf(et,function(){return ff(),null})):(e.callbackNode=null,e.callbackPriority=0),Hl=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=E.T,E.T=null,i=D.p,D.p=2,a=W,W|=4;try{gu(e,t,n)}finally{W=a,D.p=i,E.T=r}}X=1,Hl?Ed=Mp(o,e.containerInfo,Od,sf,cf,of,lf,ff,af,null,null):(sf(),cf(),lf())}function af(e){if(X!==0){var t=bd.onRecoverableError;t(e,{componentStack:null})}}function of(){X===3&&(X=0,Iu(xd,bd),X=4)}function sf(){if(X===1){X=0;var e=bd,t=xd,n=Sd,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=E.T,E.T=null;var i=D.p;D.p=2;var a=W;W|=4;try{pu=mu=!1,Mu(t,e,n),n=cp;var o=ti(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&ei(s.ownerDocument.documentElement,s)){if(c!==null&&ni(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=$r(s,h),v=$r(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}gh=!!sp,cp=sp=null}finally{W=a,D.p=i,E.T=r}}e.current=t,X=2}}function cf(){if(X===2){X=0;var e=bd,t=xd,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=E.T,E.T=null;var r=D.p;D.p=2;var i=W;W|=4;try{vu(e,t.alternate,t)}finally{W=i,D.p=r,E.T=n}}X=3}}function lf(){if(X===4||X===3){X=0;var e=Ed;Ed=null,Ye();var t=bd,n=xd,r=Sd,i=Td,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?X=5:(X=0,xd=bd=null,uf(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(yd=null),Ot(r),n=n.stateNode,ot&&typeof ot.onCommitFiberRoot==`function`)try{ot.onCommitFiberRoot(at,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=E.T,a=D.p,D.p=2,E.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{E.T=n,D.p=a}}if(i=Dd,o=Od,Od=null,i!==null&&(Dd=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)n=(0,i[c])(o),n!==void 0&&e.finished.finally(n);Sd&3&&df(),Ef(t),a=t.pendingLanes,r&261930&&a&42?t===Ad?kd++:(kd=0,Ad=t):(kd=0,Ad=null),Df(0,!1)}}function uf(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,za(t)))}function df(){return Ed!==null&&(Ed.skipTransition(),Ed=null),sf(),cf(),lf(),ff()}function ff(){if(X!==5)return!1;var e=bd,t=Cd;Cd=0;var n=Ot(Sd),r=E.T,a=D.p;try{D.p=32>n?32:n,E.T=null,n=wd,wd=null;var o=bd,s=Sd;if(X=0,xd=bd=null,Sd=0,W&6)throw Error(i(331));var c=W;if(W|=4,Zu(o.current),Uu(o,o.current,s,n),W=c,Df(0,!1),ot&&typeof ot.onPostCommitFiberRoot==`function`)try{ot.onPostCommitFiberRoot(at,o)}catch{}return!0}finally{D.p=a,E.T=r,uf(e,t)}}function pf(e,t,n){t=Xi(n,t),t=Mc(e.stateNode,t,2),e=wo(e,t,2),e!==null&&(St(e,2),Ef(e))}function Z(e,t,n){if(e.tag===3)pf(e,e,n);else for(;t!==null;){if(t.tag===3){pf(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(yd===null||!yd.has(r))){e=Xi(n,e),n=Nc(2),r=wo(t,n,2),r!==null&&(Pc(n,r,t,e),St(r,2),Ef(r));break}}t=t.return}}function mf(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new td;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(ad=!0,i.add(n),e=hf.bind(null,e,t,n),t.then(e,e))}function hf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,G===e&&(q&n)===n&&(Y===4||Y===3&&(q&62914560)===q&&300>Xe()-hd?W&2?ld|=n:Vd(e,0):ld|=n,dd===q&&(dd=0)),Ef(e)}function gf(e,t){t===0&&(t=bt()),e=Fi(e,t),e!==null&&(St(e,t),Ef(e))}function _f(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),gf(e,n)}function vf(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),gf(e,n)}function yf(e,t){return Ke(e,t)}var bf=null,xf=null,Sf=!1,Cf=!1,wf=!1,Tf=0;function Ef(e){e!==xf&&e.next===null&&(xf===null?bf=xf=e:xf=xf.next=e),Cf=!0,Sf||(Sf=!0,Nf())}function Df(e,t){if(!wf&&Cf){wf=!0;do for(var n=!1,r=bf;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-ct(42|e)+1)-1,a&=i&~(o&~s),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,Mf(r,a))}else a=q,a=gt(r,r===G?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||_t(r,a)||(n=!0,Mf(r,a))}r=r.next}while(n);wf=!1}}function Of(){kf()}function kf(){Cf=Sf=!1;var e=0;Tf!==0&&hp()&&(e=Tf);for(var t=Xe(),n=null,r=bf;r!==null;){var i=r.next,a=Af(r,t);a===0?(r.next=null,n===null?bf=i:n.next=i,i===null&&(xf=n)):(n=r,(e!==0||a&3)&&(Cf=!0)),r=i}X!==0&&X!==5||Df(e,!1),Tf!==0&&(Tf=0)}function Af(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-ct(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=yt(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=G,n=q,n=gt(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(J===2||J===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&qe(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||_t(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&qe(r),Ot(n)){case 2:case 8:n=$e;break;case 32:n=et;break;case 268435456:n=nt;break;default:n=et}return r=jf.bind(null,e),n=Ke(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&qe(r),e.callbackPriority=2,e.callbackNode=null,2}function jf(e,t){if(X!==0&&X!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(df()&&e.callbackNode!==n)return null;var r=q;return r=gt(e,e===G?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(Fd(e,r,t),Af(e,Xe()),e.callbackNode!=null&&e.callbackNode===n?jf.bind(null,e):null)}function Mf(e,t){if(df())return null;Fd(e,t,!0)}function Nf(){bp(function(){W&6?Ke(Qe,Of):kf()})}function Pf(){if(Tf===0){var e=Ga;e===0&&(e=ft,ft<<=1,!(ft&261888)&&(ft=256)),Tf=e}return Tf}function Ff(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:Dn(e)}function If(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=Ff((i[Nt]||null).action),o=r.submitter;o&&(t=(t=o[Nt]||null)?Ff(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new Jn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Tf!==0){var e=new FormData(i,o);ic(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),ic(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var Lf=0;Lf<Si.length;Lf++){var Rf=Si[Lf];Ci(Rf.toLowerCase(),`on`+(Rf[0].toUpperCase()+Rf.slice(1)))}Ci(mi,`onAnimationEnd`),Ci(hi,`onAnimationIteration`),Ci(gi,`onAnimationStart`),Ci(`dblclick`,`onDoubleClick`),Ci(`focusin`,`onFocus`),Ci(`focusout`,`onBlur`),Ci(_i,`onTransitionRun`),Ci(vi,`onTransitionStart`),Ci(yi,`onTransitionCancel`),Ci(bi,`onTransitionEnd`),Zt(`onMouseEnter`,[`mouseout`,`mouseover`]),Zt(`onMouseLeave`,[`mouseout`,`mouseover`]),Zt(`onPointerEnter`,[`pointerout`,`pointerover`]),Zt(`onPointerLeave`,[`pointerout`,`pointerover`]),Xt(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),Xt(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),Xt(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),Xt(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),Xt(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),Xt(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var zf=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),Bf=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(zf));function Vf(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;a:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){Oi(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){Oi(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[Ft];n===void 0&&(n=t[Ft]=new Set);var r=e+`__bubble`;n.has(r)||(Gf(t,e,2,!1),n.add(r))}function Hf(e,t,n){var r=0;t&&(r|=4),Gf(n,e,r,t)}var Uf=`_reactListening`+Math.random().toString(36).slice(2);function Wf(e){if(!e[Uf]){e[Uf]=!0,Jt.forEach(function(t){t!==`selectionchange`&&(Bf.has(t)||Hf(t,!1,e),Hf(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Uf]||(t[Uf]=!0,Hf(`selectionchange`,!1,t))}}function Gf(e,t,n,r){switch(Ch(t)){case 2:var i=_h;break;case 8:i=vh;break;default:i=yh}n=i.bind(null,t,n,e),i=void 0,!Ln||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function Kf(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)a:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if(s=Ht(c),s===null)return;if(l=s.tag,l===5||l===6||l===26||l===27){r=a=s;continue a}c=c.parentNode}}r=r.return}Fn(function(){var r=a,i=An(n),s=[];a:{var c=xi.get(e);if(c!==void 0){var l=Jn,u=e;switch(e){case`keypress`:if(Un(n)===0)break a;case`keydown`:case`keyup`:l=fr;break;case`focusin`:u=`focus`,l=rr;break;case`focusout`:u=`blur`,l=rr;break;case`beforeblur`:case`afterblur`:l=rr;break;case`click`:if(n.button===2)break a;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=tr;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=nr;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=hr;break;case mi:case hi:case gi:l=ir;break;case bi:l=gr;break;case`scroll`:case`scrollend`:l=Xn;break;case`wheel`:l=_r;break;case`copy`:case`cut`:case`paste`:l=ar;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=pr;break;case`submit`:l=mr;break;case`toggle`:case`beforetoggle`:l=vr}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=In(m,p),g!=null&&d.push(qf(m,g,h))),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){a:{if(l=e===`mouseover`||e===`pointerover`,c=e===`mouseout`||e===`pointerout`,l&&n!==kn&&(u=n.relatedTarget||n.fromElement)&&(Ht(u)||u[Pt]))break a;(c||l)&&(u=i.window===i?i:(l=i.ownerDocument)?l.defaultView||l.parentWindow:window,c?(l=n.relatedTarget||n.toElement,c=r,l=l?Ht(l):null,l!==null&&(f=o(l),d=l.tag,l!==f||d!==5&&d!==27&&d!==6)&&(l=null)):(c=null,l=r),c!==l&&(d=tr,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=pr,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=c==null?u:Wt(c),h=l==null?u:Wt(l),u=new d(g,m+`leave`,c,n,i),u.target=f,u.relatedTarget=h,g=null,Ht(i)===r&&(d=new d(p,m+`enter`,l,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=c&&l?ie(c,l,Yf):null,c!==null&&Xf(s,u,c,d,!1),l!==null&&f!==null&&Xf(s,f,l,d,!0)))}a:{if(c=r?Wt(r):window,l=c.nodeName&&c.nodeName.toLowerCase(),l===`select`||l===`input`&&c.type===`file`)var _=Lr;else if(jr(c)){if(Rr)_=qr;else{_=Gr;var v=Wr}}else l=c.nodeName,!l||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&wn(r.elementType)&&(_=Lr):_=Kr;if(_&&=_(e,r)){Mr(s,_,n,i);break a}v&&v(e,c,r)}switch(v=r?Wt(r):window,e){case`focusin`:(jr(v)||v.contentEditable===`true`)&&(ii=v,ai=r,oi=null);break;case`focusout`:oi=ai=ii=null;break;case`mousedown`:si=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:si=!1,ci(s,n,i);break;case`selectionchange`:if(ri)break;case`keydown`:case`keyup`:ci(s,n,i)}var y;if(br)b:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break b;case`compositionend`:b=`onCompositionEnd`;break b;case`compositionupdate`:b=`onCompositionUpdate`;break b}b=void 0}else Dr?Tr(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(j&&n.locale!==`ko`&&(Dr||b!==`onCompositionStart`?b===`onCompositionEnd`&&Dr&&(y=Hn()):(zn=i,Bn=`value`in zn?zn.value:zn.textContent,Dr=!0)),v=Jf(r,b),0<v.length&&(b=new or(b,e,null,n,i),s.push({event:b,listeners:v}),y?b.data=y:(y=Er(n),y!==null&&(b.data=y)))),(y=Sr?Or(e,n):kr(e,n))&&(b=Jf(r,`onBeforeInput`),0<b.length&&(v=new or(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:v,listeners:b}),v.data=y)),If(s,e,r,n,i)}Vf(s,t)})}function qf(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Jf(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=In(e,n),i!=null&&r.unshift(qf(e,i,a)),i=In(e,t),i!=null&&r.push(qf(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Yf(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Xf(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=In(n,a),l!=null&&o.unshift(qf(n,l,c))):i||(l=In(n,a),l!=null&&o.push(qf(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Zf=/\r\n?/g,Qf=/\u0000|\uFFFD/g;function $f(e){return(typeof e==`string`?e:``+e).replace(Zf,`
`).replace(Qf,``)}function ep(e,t){return t=$f(t),$f(e)===t}function $(e,t,n,r,a,o){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||bn(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&bn(e,``+r);else return;break;case`className`:an(e,`class`,r);break;case`tabIndex`:an(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:an(e,n,r);break;case`style`:Cn(e,r,o);return;case`data`:if(t!==`object`){an(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)){e.removeAttribute(n);break}if(r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=Dn(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,a.name,a,null),$(e,t,`formEncType`,a.formEncType,a,null),$(e,t,`formMethod`,a.formMethod,a,null),$(e,t,`formTarget`,a.formTarget,a,null)):($(e,t,`encType`,a.encType,a,null),$(e,t,`method`,a.method,a,null),$(e,t,`target`,a.target,a,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=Dn(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=On);return;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:break;case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=Dn(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),rn(e,`popover`,r);break;case`xlinkActuate`:on(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:on(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:on(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:on(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:on(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:on(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:on(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:on(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:on(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:rn(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=Tn.get(n)||n,rn(e,n,r);else return}k=!0}function tp(e,t,n,r,a,o){switch(n){case`style`:Cn(e,r,o);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)bn(e,r);else if(typeof r==`number`||typeof r==`bigint`)bn(e,``+r);else return;break;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=On);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:return;case`innerText`:case`textContent`:return;default:if(!Yt.hasOwnProperty(n))a:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),o=n.slice(2,a?n.length-7:void 0),t=e[Nt]||null,t=t==null?null:t[n],typeof t==`function`&&e.removeEventListener(o,t,a),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,r,a);break a}k=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):rn(e,n,r)}return}k=!0}function np(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,o,s,n,null)}}a&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:$(e,t,r,d,n,null)}}hn(e,o,c,l,u,s,a,!1);return;case`select`:for(a in Q(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a],c!=null))switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:$(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&_n(e,!!r,n,!0):_n(e,!!r,t,!1);return;case`textarea`:for(s in Q(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:$(e,t,s,c,n,null)}yn(e,r,a,o);return;case`option`:for(l in n)if(n.hasOwnProperty(l)&&(r=n[l],r!=null))switch(l){case`selected`:e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`;break;default:$(e,t,l,r,n,null)}return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<zf.length;r++)Q(zf[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,u,r,n,null)}return;default:if(wn(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&tp(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&$(e,t,c,r,n,null))}var rp={};function ip(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:break;case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(k=!0),o=m;break;case`name`:m!==f&&(k=!0),a=m;break;case`checked`:m!==f&&(k=!0),u=m;break;case`defaultChecked`:m!==f&&(k=!0),d=m;break;case`value`:m!==f&&(k=!0),s=m;break;case`defaultValue`:m!==f&&(k=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}mn(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||$(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:o!==l&&(k=!0),p=o;break;case`defaultValue`:o!==l&&(k=!0),c=o;break;case`multiple`:o!==l&&(k=!0),s=o;default:o!==l&&$(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?_n(e,!!n,n?[]:``,!1):_n(e,!!n,t,!0)):_n(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:break;case`children`:break;default:$(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:a!==o&&(k=!0),p=a;break;case`defaultValue`:a!==o&&(k=!0),m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&$(e,t,s,a,r,o)}vn(e,p,m);return;case`option`:for(var h in n)if(p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h))switch(h){case`selected`:e.selected=!1;break;default:$(e,t,h,null,r,p)}for(l in r)if(p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null))switch(l){case`selected`:p!==m&&(k=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`;break;default:$(e,t,l,p,r,m)}return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(wn(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&tp(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||tp(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function ap(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function op(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&ap(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&ap(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var sp=null,cp=null;function lp(e){return e.nodeType===9?e:e.ownerDocument}function up(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function dp(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function fp(e,t,n,r){return n=lp(n).createElement(e),n[Mt]=r,n[Nt]=t,np(n,e,t),Kt(n),n}function pp(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var mp=null;function hp(){var e=window.event;return e&&e.type===`popstate`?e!==mp&&(mp=e,!0):(mp=null,!1)}var gp=typeof setTimeout==`function`?setTimeout:void 0,_p=typeof clearTimeout==`function`?clearTimeout:void 0,vp=typeof Promise==`function`?Promise:void 0,yp=typeof requestAnimationFrame==`function`?requestAnimationFrame:gp,bp=typeof queueMicrotask==`function`?queueMicrotask:vp===void 0?gp:function(e){return vp.resolve(null).then(e).catch(xp)};function xp(e){setTimeout(function(){throw e})}function Sp(e){return e===`head`}function Cp(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Hh(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)_m(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,_m(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[zt]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&_m(e.ownerDocument.body)}n=i}while(n);Hh(t)}function wp(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function Tp(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display===`inline`){if(t=e.getClientRects(),t.length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function Ep(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,n=t.margin,n==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function Dp(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Op(e){return Dp(e.getBoundingClientRect(),getComputedStyle(e),e)}function kp(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return Dp(t,n,e)}function Ap(e){return e.documentElement.clientHeight}function jp(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Mp(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(Ap(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if(u+=Xm(f),u>$m){s.length=o;break}f=new Promise(jp.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),s=getComputedStyle(r.target,r.pseudoElement),s.width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Np(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Np.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:S({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Np.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Np.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Pp(e){return{name:e,group:new Np(`group`,e),imagePair:new Np(`image-pair`,e),old:new Np(`old`,e),new:new Np(`new`,e)}}function Fp(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Fp.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(Bp(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=Rp(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),h(this._fragmentFiber.child,!1,Ip,e,s,r)}this._eventListeners=a}};function Ip(e,t,n,r){return b(e).addEventListener(t,n,r),!1}Fp.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=Bp(r,e,t,n),t!==-1)){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=Rp(i.optionsOrUseCapture),h(this._fragmentFiber.child,!1,Lp,e,n,i),r.splice(t,1),a!==null&&a()}};function Lp(e,t,n,r){return b(e).removeEventListener(t,n,r),!1}function Rp(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function zp(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function Bp(e,t,n,r){if(e.length===0)return-1;r=zp(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&zp(a.optionsOrUseCapture)===r)return i}return-1}Fp.prototype.dispatchEvent=function(e){var t=g(this._fragmentFiber);if(t===null)return!0;t=b(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},Fp.prototype.focus=function(e){h(this._fragmentFiber.child,!0,Vp,e,void 0,void 0)};function Vp(e,t){return e.tag!==6&&(e=b(e),pm(e,t))}Fp.prototype.focusLast=function(e){var t=[];h(this._fragmentFiber.child,!0,Hp,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Vp(t[n],e);n--);};function Hp(e,t){return t.push(e),!1}Fp.prototype.blur=function(){var e=g(this._fragmentFiber);e!==null&&(e=b(e),e=lp(e).activeElement,e!==null&&h(this._fragmentFiber.child,!1,Up,e,void 0,void 0))};function Up(e,t){return e.tag!==6&&(e=b(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Fp.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),h(this._fragmentFiber.child,!1,Wp,e,void 0,void 0)};function Wp(e,t){return e.tag!==6&&(e=b(e),t.observe(e),!1)}Fp.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),h(this._fragmentFiber.child,!1,Gp,e,void 0,void 0);for(var n=t=0;n<Kp.length;n++){var r=Kp[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Kp[t++]=r}Kp.length=t}};function Gp(e,t){return e.tag!==6&&(e=b(e),t.unobserve(e),!1)}var Kp=[],qp=!1;function Jp(e,t,n){Kp.push({fragmentInstance:e,observer:t,instance:n}),qp||(qp=!0,mm(function(){qp=!1;var e=Kp;Kp=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}Fp.prototype.getClientRects=function(){var e=[];return h(this._fragmentFiber.child,!1,Yp,e,void 0,void 0),e};function Yp(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=b(e),t.push.apply(t,e.getClientRects());return!1}Fp.prototype.getRootNode=function(e){var t=g(this._fragmentFiber);return t===null?this:b(t).getRootNode(e)},Fp.prototype.compareDocumentPosition=function(e){var t=g(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];h(this._fragmentFiber.child,!1,Hp,n,void 0,void 0);var r=b(t);if(n.length===0){if(n=r,_(this._fragmentFiber)){a:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break a}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=v(t)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=b(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=b(n[0]),i=b(n[n.length-1]);var a=_(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Xp(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Xp(e,t,n,r,i){var a=Ht(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)a:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break a}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;a:{for(a=t,t=g(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break a}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=ie(n,a,x),t===null?t=!1:(h(t,!0,ne,a,n),a=ee,ee=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&(t=ie(r,a,x),t===null?t=!1:(h(t,!0,re,a,r),a=ee,te=ee=null,t=a!==null)),t):!1}function Zp(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Fp.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(i(566));var t=[];h(this._fragmentFiber.child,!1,Hp,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=v(this._fragmentFiber);if(r=n?r[1]||r[0]||g(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=b(r),Zp(e,n);return}if(r=b(r),r.nodeType!==9){if(r.nodeType===11){n=`host`in r?r.host:null,n!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var a=t[r];a.tag===6?(a=b(a),Zp(a,n)):b(a).scrollIntoView(e),r+=n?-1:1}};function Qp(e,t){return e=b(e),$p(e,t),!1}function $p(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function em(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){for(var r=0,i=0;i<Kp.length;i++){var a=Kp[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(Kp[r++]=a)}Kp.length=r,n.observe(e)}),$p(e,t))}function tm(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?Jp(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function nm(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:nm(n),Vt(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function rm(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[zt])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=lm(e.nextSibling),e===null)break}return null}function im(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=lm(e.nextSibling),e===null))return null;return e}function am(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=lm(e.nextSibling),e===null))return null;return e}function om(e){return e.data===`$?`||e.data===`$~`}function sm(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function cm(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function lm(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var um=null;function dm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return lm(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function fm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function pm(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function mm(e){yp(function(){yp(function(t){return e(t)})})}function hm(e,t,n){switch(t=lp(n),e){case`html`:if(e=t.documentElement,!e)throw Error(i(452));return e;case`head`:if(e=t.head,!e)throw Error(i(453));return e;case`body`:if(e=t.body,!e)throw Error(i(454));return e;default:throw Error(i(451))}}function gm(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&$(e,t,r,null,rp,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===On&&(e.onclick=null),Vt(e)}function _m(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Vt(e)}var vm=new Map,ym=new Set;function bm(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var xm=D.d;D.d={f:Sm,r:Cm,D:Em,C:Dm,L:Om,m:km,X:jm,S:Am,M:Mm};function Sm(){var e=xm.f(),t=zd();return e||t}function Cm(e){var t=Ut(e);t!==null&&t.tag===5&&t.type===`form`?oc(t):xm.r(e)}var wm=typeof document>`u`?null:document;function Tm(e,t,n){var r=wm;if(r&&typeof t==`string`&&t){var i=pn(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),ym.has(i)||(ym.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),np(t,`link`,e),Kt(t),r.head.appendChild(t)))}}function Em(e){xm.D(e),Tm(`dns-prefetch`,e,null)}function Dm(e,t){xm.C(e,t),Tm(`preconnect`,e,t)}function Om(e,t,n){xm.L(e,t,n);var r=wm;if(r&&e&&t){var i=`link[rel="preload"][as="`+pn(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+pn(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+pn(n.imageSizes)+`"]`)):i+=`[href="`+pn(e)+`"]`;var a=i;switch(t){case`style`:a=Pm(e);break;case`script`:a=Rm(e)}if(!(vm.has(a)||(e=S({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),vm.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(Fm(a))||t===`script`&&r.querySelector(zm(a))))){var o=r.createElement(`link`);np(o,`link`,e),t===`style`&&(o[Bt]=!0,o.onload=o.onerror=function(){qt(o)}),Kt(o),r.head.appendChild(o)}}}function km(e,t){xm.m(e,t);var n=wm;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+pn(r)+`"][href="`+pn(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Rm(e)}if(!vm.has(a)&&(e=S({rel:`modulepreload`,href:e},t),vm.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(zm(a)))return}r=n.createElement(`link`),np(r,`link`,e),Kt(r),n.head.appendChild(r)}}}function Am(e,t,n){xm.S(e,t,n);var r=wm;if(r&&e){var i=Gt(r).hoistableStyles,a=Pm(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(Fm(a)))s.loading=5;else{e=S({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=vm.get(a))&&Hm(e,n);var c=o=r.createElement(`link`);Kt(c),np(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Vm(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function jm(e,t){xm.X(e,t);var n=wm;if(n&&e){var r=Gt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=S({src:e,async:!0},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),Kt(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Mm(e,t){xm.M(e,t);var n=wm;if(n&&e){var r=Gt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=S({src:e,async:!0,type:`module`},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),Kt(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Nm(e,t,n,r){var a=(a=Me.current)?bm(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=Pm(n.href),t=Gt(a).hoistableStyles,r=t.get(n),r||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Pm(n.href);var o=Gt(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(Fm(e)))?o._p||(s.instance=o,s.state.loading=5):(o=vm.get(e),o||(o={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},vm.set(e,o)),Lm(a,e,o,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=Rm(n),t=Gt(a).hoistableScripts,r=t.get(n),r||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function Pm(e){return`href="`+pn(e)+`"`}function Fm(e){return`link[rel="stylesheet"][`+e+`]`}function Im(e){return S({},e,{"data-precedence":e.precedence,precedence:null})}function Lm(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[Bt]){r.loading=1;return}}else t=e.createElement(`link`),t[Bt]=!0,t.onload=t.onerror=qt.bind(null,t),np(t,`link`,n),Kt(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function Rm(e){return`[src="`+pn(e)+`"]`}function zm(e){return`script[async]`+e}function Bm(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+pn(n.href)+`"]`);if(r)return t.instance=r,Kt(r),r;var a=S({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),Kt(r),np(r,`style`,a),Vm(r,n.precedence,e),t.instance=r;case`stylesheet`:a=Pm(n.href);var o=e.querySelector(Fm(a));if(o)return t.state.loading|=4,t.instance=o,Kt(o),o;r=Im(n),(a=vm.get(a))&&Hm(r,a),o=(e.ownerDocument||e).createElement(`link`),Kt(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),np(o,`link`,r),t.state.loading|=4,Vm(o,n.precedence,e),t.instance=o;case`script`:return o=Rm(n.src),(a=e.querySelector(zm(o)))?(t.instance=a,Kt(a),a):(r=n,(a=vm.get(o))&&(r=S({},n),Um(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),Kt(a),np(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Vm(r,n.precedence,e));return t.instance}function Vm(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Hm(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Um(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Wm=null;function Gm(e,t,n){if(Wm===null){var r=new Map,i=Wm=new Map;i.set(n,r)}else i=Wm,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[zt]||a[Mt]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Km(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function qm(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;switch(t.rel){case`stylesheet`:return e=t.disabled,typeof t.precedence==`string`&&e==null;default:return!0}case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Jm(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function Ym(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Xm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function Zm(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=Xm(t),e.suspenseyImages.push(t)),e=rh.bind(e),t.decode().then(e,e))}function Qm(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Pm(r.href),a=t.querySelector(Fm(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=nh.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,Kt(a);return}a=t.ownerDocument||t,r=Im(r),(i=vm.get(i))&&Hm(r,i),a=a.createElement(`link`),Kt(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),np(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=nh.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var $m=0;function eh(e,t){return e.stylesheets&&e.count===0&&ah(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&$m===0&&($m=62500*op());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>$m?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function th(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)ah(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function nh(){this.count--,th(this)}function rh(){this.imgCount--,th(this)}var ih=null;function ah(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ih=new Map,t.forEach(oh,e),ih=null,nh.call(e))}function oh(e,t){if(!(t.state.loading&4)){var n=ih.get(e);if(n)var r=n.get(null);else{n=new Map,ih.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=nh.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var sh={$$typeof:T,Provider:null,Consumer:null,_currentValue:Te,_currentValue2:Te,_threadCount:0};function ch(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=xt(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=xt(0),this.hiddenUpdates=xt(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function lh(e,t,n,r,i,a,o,s,c,l,u,d){return e=new ch(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=Bi(3,null,null,t),e.current=a,a.stateNode=e,t=Ra(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},xo(a),e}function uh(e){return e?(e=Ri,e):Ri}function dh(e,t,n,r,i,a){i=uh(i),r.context===null?r.context=i:r.pendingContext=i,r=Co(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=wo(e,r,t),n!==null&&(Pd(n,e,t),To(n,e,t))}function fh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ph(e,t){fh(e,t),(e=e.alternate)&&fh(e,t)}function mh(e){if(e.tag===13||e.tag===31){var t=Fi(e,67108864);t!==null&&Pd(t,e,67108864),ph(e,67108864)}}function hh(e){if(e.tag===13||e.tag===31){var t=jd();t=Dt(t);var n=Fi(e,t);n!==null&&Pd(n,e,t),ph(e,t)}}var gh=!0;function _h(e,t,n,r){var i=E.T;E.T=null;var a=D.p;try{D.p=2,yh(e,t,n,r)}finally{D.p=a,E.T=i}}function vh(e,t,n,r){var i=E.T;E.T=null;var a=D.p;try{D.p=8,yh(e,t,n,r)}finally{D.p=a,E.T=i}}function yh(e,t,n,r){if(gh){var i=bh(r);if(i===null)Kf(e,t,r,xh,n),Mh(e,r);else if(Ph(i,e,t,n,r))r.stopPropagation();else if(Mh(e,r),t&4&&-1<jh.indexOf(e)){for(;i!==null;){var a=Ut(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=ht(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-ct(o);s.entanglements[1]|=c,o&=~c}Ef(a),!(W&6)&&(_d=Xe()+500,Df(0,!1))}}break;case 31:case 13:s=Fi(a,2),s!==null&&Pd(s,a,2),zd(),ph(a,2)}if(a=bh(r),a===null&&Kf(e,t,r,xh,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else Kf(e,t,r,null,n)}}function bh(e){return e=An(e),Sh(e)}var xh=null;function Sh(e){if(xh=null,e=Ht(e),e!==null){var t=o(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=s(t),e!==null)return e;e=null}else if(n===31){if(e=c(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return xh=e,null}function Ch(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Ze()){case Qe:return 2;case $e:return 8;case et:case tt:return 32;case nt:return 268435456;default:return 32}default:return 32}}var wh=!1,Th=null,Eh=null,Dh=null,Oh=new Map,kh=new Map,Ah=[],jh=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Mh(e,t){switch(e){case`focusin`:case`focusout`:Th=null;break;case`dragenter`:case`dragleave`:Eh=null;break;case`mouseover`:case`mouseout`:Dh=null;break;case`pointerover`:case`pointerout`:Oh.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:kh.delete(t.pointerId)}}function Nh(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=Ut(t),t!==null&&mh(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Ph(e,t,n,r,i){switch(t){case`focusin`:return Th=Nh(Th,e,t,n,r,i),!0;case`dragenter`:return Eh=Nh(Eh,e,t,n,r,i),!0;case`mouseover`:return Dh=Nh(Dh,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return Oh.set(a,Nh(Oh.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,kh.set(a,Nh(kh.get(a)||null,e,t,n,r,i)),!0}return!1}function Fh(e){var t=Ht(e.target);if(t!==null){var n=o(t);if(n!==null){if(t=n.tag,t===13){if(t=s(n),t!==null){e.blockedOn=t,At(e.priority,function(){hh(n)});return}}else if(t===31){if(t=c(n),t!==null){e.blockedOn=t,At(e.priority,function(){hh(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ih(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=bh(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);kn=r,n.target.dispatchEvent(r),kn=null}else return t=Ut(n),t!==null&&mh(t),e.blockedOn=n,!1;t.shift()}return!0}function Lh(e,t,n){Ih(e)&&n.delete(t)}function Rh(){wh=!1,Th!==null&&Ih(Th)&&(Th=null),Eh!==null&&Ih(Eh)&&(Eh=null),Dh!==null&&Ih(Dh)&&(Dh=null),Oh.forEach(Lh),kh.forEach(Lh)}function zh(e,n){e.blockedOn===n&&(e.blockedOn=null,wh||(wh=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,Rh)))}var Bh=null;function Vh(e){Bh!==e&&(Bh=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){Bh===e&&(Bh=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(Sh(r||n)===null)continue;break}var a=Ut(n);a!==null&&(e.splice(t,3),t-=3,ic(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Hh(e){function t(t){return zh(t,e)}Th!==null&&zh(Th,e),Eh!==null&&zh(Eh,e),Dh!==null&&zh(Dh,e),Oh.forEach(t),kh.forEach(t);for(var n=0;n<Ah.length;n++){var r=Ah[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<Ah.length&&(n=Ah[0],n.blockedOn===null);)Fh(n),n.blockedOn===null&&Ah.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[Nt]||null;if(typeof a==`function`)o||Vh(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[Nt]||null)s=o.formAction;else if(Sh(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Vh(n)}}}function Uh(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Wh(e){this._internalRoot=e}Gh.prototype.render=Wh.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));var n=t.current;dh(n,jd(),e,t,null,null)},Gh.prototype.unmount=Wh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;dh(e.current,2,null,e,null,null),zd(),t[Pt]=null}};function Gh(e){this._internalRoot=e}Gh.prototype.unstable_scheduleHydration=function(e){if(e){var t=kt();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ah.length&&t!==0&&t<Ah[n].priority;n++);Ah.splice(n,0,e),n===0&&Fh(e)}};var Kh=n.version;if(Kh!==`19.3.0`)throw Error(i(527,Kh,`19.3.0`));D.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=d(t),e=e===null?null:p(e),e=e===null?null:e.stateNode,e};var qh={bundleType:0,version:`19.3.0`,rendererPackageName:`react-dom`,currentDispatcherRef:E,reconcilerVersion:`19.3.0`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var Jh=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Jh.isDisabled&&Jh.supportsFiber)try{at=Jh.inject(qh),ot=Jh}catch{}}e.createRoot=function(e,t){if(!a(e))throw Error(i(299));var n=!1,r=``,o=Dc,s=Oc,c=kc;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=lh(e,1,!1,null,null,n,r,null,o,s,c,Uh),e[Pt]=t.current,Wf(e),new Wh(t)}})),g=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=h()})),_=c(u(),1),v=g(),y=`modulepreload`,b=function(e){return`/lohas-life-forum/`+e},ee={},te=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e=document.getElementsByTagName(`link`),i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?import.meta.resolve(e):new URL(e,import.meta.url).href}r=o(t.map(t=>{if(t=b(t,n),t=s(t),t in ee)return;ee[t]=!0;let r=t.endsWith(`.css`);for(let n=e.length-1;n>=0;n--){let i=e[n];if(i.href===t&&(!r||i.rel===`stylesheet`))return}let i=document.createElement(`link`);if(i.rel=r?`stylesheet`:y,r||(i.as=`script`),i.crossOrigin=``,i.href=t,a&&i.setAttribute(`nonce`,a),document.head.appendChild(i),r)return new Promise((e,n)=>{i.addEventListener(`load`,e),i.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${t}`)))})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},ne=/^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i,re=/^[\\/]{2}/;function x(e,t){return t+e.replace(/\\/g,`/`)}var ie=`popstate`;function S(e){return typeof e==`object`&&!!e&&`pathname`in e&&`search`in e&&`hash`in e&&`state`in e&&`key`in e}function ae(e={}){function t(e,t){let{pathname:n=`/`,search:r=``,hash:i=``}=T(e.location.hash.substring(1));return!n.startsWith(`/`)&&!n.startsWith(`.`)&&(n=`/`+n),ce(``,{pathname:n,search:r,hash:i},t.state&&t.state.usr||null,t.state&&t.state.key||`default`)}function n(e,t){let n=e.document.querySelector(`base`),r=``;if(n&&n.getAttribute(`href`)){let t=e.location.href,n=t.indexOf(`#`);r=n===-1?t:t.slice(0,n)}return r+`#`+(typeof t==`string`?t:le(t))}function r(e,t){w(e.pathname.charAt(0)===`/`,`relative pathnames are not supported in hash history.push(${JSON.stringify(t)})`)}return ue(t,n,r,e)}function C(e,t){if(e===!1||e==null)throw Error(t)}function w(e,t){if(!e){typeof console<`u`&&console.warn(t);try{throw Error(t)}catch{}}}function oe(){return Math.random().toString(36).substring(2,10)}function se(e,t){return{usr:e.state,key:e.key,idx:t,masked:e.mask?{pathname:e.pathname,search:e.search,hash:e.hash}:void 0}}function ce(e,t,n=null,r,i){return{pathname:typeof e==`string`?e:e.pathname,search:``,hash:``,...typeof t==`string`?T(t):t,state:n,key:t&&t.key||r||oe(),mask:i}}function le({pathname:e=`/`,search:t=``,hash:n=``}){return t&&t!==`?`&&(e+=t.charAt(0)===`?`?t:`?`+t),n&&n!==`#`&&(e+=n.charAt(0)===`#`?n:`#`+n),e}function T(e){let t={};if(e){let n=e.indexOf(`#`);n>=0&&(t.hash=e.substring(n),e=e.substring(0,n));let r=e.indexOf(`?`);r>=0&&(t.search=e.substring(r),e=e.substring(0,r)),e&&(t.pathname=e)}return t}function ue(e,t,n,r={}){let{window:i=document.defaultView,v5Compat:a=!1}=r,o=i.history,s=`POP`,c=null,l=u();l??(l=0,o.replaceState({...o.state,idx:l},``));function u(){return(o.state||{idx:null}).idx}function d(){s=`POP`;let e=u(),t=e==null?null:e-l;l=e,c&&c({action:s,location:h.location,delta:t})}function f(e,t){s=`PUSH`;let r=S(e)?e:ce(h.location,e,t);n&&n(r,e),l=u()+1;let d=se(r,l),f=h.createHref(r.mask||r);try{o.pushState(d,``,f)}catch(e){if(e instanceof DOMException&&e.name===`DataCloneError`)throw e;i.location.assign(f)}a&&c&&c({action:s,location:h.location,delta:1})}function p(e,t){s=`REPLACE`;let r=S(e)?e:ce(h.location,e,t);n&&n(r,e),l=u();let i=se(r,l),d=h.createHref(r.mask||r);o.replaceState(i,``,d),a&&c&&c({action:s,location:h.location,delta:0})}function m(e){return de(i,e)}let h={get action(){return s},get location(){return e(i,o)},listen(e){if(c)throw Error(`A history only accepts one active listener`);return i.addEventListener(ie,d),c=e,()=>{i.removeEventListener(ie,d),c=null}},createHref(e){return t(i,e)},createURL:m,encodeLocation(e){let t=m(e);return{pathname:t.pathname,search:t.search,hash:t.hash}},push:f,replace:p,go(e){return o.go(e)}};return h}function de(e,t,n=!1){let r=`http://localhost`;e&&(r=e.location.origin===`null`?e.location.href:e.location.origin),C(r,`No window.location.(origin|href) available to create URL`);let i=typeof t==`string`?t:le(t);return i=i.replace(/ $/,`%20`),!n&&re.test(i)&&(i=r+i),new URL(i,r)}function fe(e,t,n=`/`){return pe(e,t,n,!1)}function pe(e,t,n,r,i){let a=O((typeof t==`string`?T(t):t).pathname||`/`,n);if(a==null)return null;let o=i??me(e),s=null,c=ke(a);for(let e=0;s==null&&e<o.length;++e)s=Te(o[e],c,r);return s}function me(e){let t=he(e);return _e(t),t}function he(e,t=[],n=[],r=``,i=!1){let a=(e,a,o=i,s)=>{let c={relativePath:s===void 0?e.path||``:s,caseSensitive:e.caseSensitive===!0,childrenIndex:a,route:e};if(c.relativePath.startsWith(`/`)){if(!c.relativePath.startsWith(r)&&o)return;C(c.relativePath.startsWith(r),`Absolute route path "${c.relativePath}" nested under path "${r}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),c.relativePath=c.relativePath.slice(r.length)}let l=Le([r,c.relativePath]),u=n.concat(c);e.children&&e.children.length>0&&(C(e.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${l}".`),he(e.children,t,u,l,o)),(e.path!=null||e.index)&&t.push({path:l,score:E(l,e.index),routesMeta:u.map((e,t)=>{let[n,r]=Oe(e.relativePath,e.caseSensitive,t===u.length-1);return{...e,matcher:n,compiledParams:r}})})};return e.forEach((e,t)=>{if(e.path===``||!e.path?.includes(`?`))a(e,t);else for(let n of ge(e.path))a(e,t,!0,n)}),t}function ge(e){let t=e.split(`/`);if(t.length===0)return[];let[n,...r]=t,i=n.endsWith(`?`),a=n.replace(/\?$/,``);if(r.length===0)return i?[a,``]:[a];let o=ge(r.join(`/`)),s=[];return s.push(...o.map(e=>e===``?a:[a,e].join(`/`))),i&&s.push(...o),s.map(t=>e.startsWith(`/`)&&t===``?`/`:t)}function _e(e){e.sort((e,t)=>e.score===t.score?D(e.routesMeta.map(e=>e.childrenIndex),t.routesMeta.map(e=>e.childrenIndex)):t.score-e.score)}var ve=/^:[\w-]+$/,ye=3,be=2,xe=1,Se=10,Ce=-2,we=e=>e===`*`;function E(e,t){let n=e.split(`/`),r=n.length;return n.some(we)&&(r+=Ce),t&&(r+=be),n.filter(e=>!we(e)).reduce((e,t)=>e+(ve.test(t)?ye:t===``?xe:Se),r)}function D(e,t){return e.length===t.length&&e.slice(0,-1).every((e,n)=>e===t[n])?e[e.length-1]-t[t.length-1]:0}function Te(e,t,n=!1){let{routesMeta:r}=e,i={},a=`/`,o=[];for(let e=0;e<r.length;++e){let s=r[e],c=e===r.length-1,l=a===`/`?t:t.slice(a.length)||`/`,u={path:s.relativePath,caseSensitive:s.caseSensitive,end:c},d=s.matcher&&s.compiledParams?De(u,l,s.matcher,s.compiledParams):Ee(u,l),f=s.route;if(!d&&c&&n&&!r[r.length-1].route.index&&(d=Ee({path:s.relativePath,caseSensitive:s.caseSensitive,end:!1},l)),!d)return null;Object.assign(i,d.params),o.push({params:i,pathname:Le([a,d.pathname]),pathnameBase:ze(Le([a,d.pathnameBase])),route:f}),d.pathnameBase!==`/`&&(a=Le([a,d.pathnameBase]))}return o}function Ee(e,t){typeof e==`string`&&(e={path:e,caseSensitive:!1,end:!0});let[n,r]=Oe(e.path,e.caseSensitive,e.end);return De(e,t,n,r)}function De(e,t,n,r){let i=t.match(n);if(!i)return null;let a=i[0],o=Re(a,1),s=i.slice(1);return{params:r.reduce((e,{paramName:t,isOptional:n},r)=>{if(t===`*`){let e=s[r]||``;o=Re(a.slice(0,a.length-e.length),1)}let i=s[r];return e[t]=n&&!i?void 0:(i||``).replace(/%2F/g,`/`),e},{}),pathname:a,pathnameBase:o,pattern:e}}function Oe(e,t=!1,n=!0){w(e===`*`||!e.endsWith(`*`)||e.endsWith(`/*`),`Route path "${e}" will be treated as if it were "${e.replace(/\*$/,`/*`)}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/,`/*`)}".`);let r=[],i=`^`+e.replace(/\/*\*?$/,``).replace(/^\/*/,`/`).replace(/[\\.*+^${}|()[\]]/g,`\\$&`).replace(/\/:([\w-]+)(\?)?/g,(e,t,n,i,a)=>{if(r.push({paramName:t,isOptional:n!=null}),n){let t=a.charAt(i+e.length);return t&&t!==`/`?`/([^\\/]*)`:`(?:/([^\\/]*))?`}return`/([^\\/]+)`}).replace(/\/([\w-]+)\?(\/|$)/g,`(/$1)?$2`);return e.endsWith(`*`)?(r.push({paramName:`*`}),i+=e===`*`||e===`/*`?`(.*)$`:`(?:\\/(.+)|\\/*)$`):n?i+=`\\/*$`:e!==``&&e!==`/`&&(i+=`(?:(?=\\/|$))`),[new RegExp(i,t?void 0:`i`),r]}function ke(e){try{return e.split(`/`).map(e=>decodeURIComponent(e).replace(/\//g,`%2F`)).join(`/`)}catch(t){return w(!1,`The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`),e}}function O(e,t){if(t===`/`)return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith(`/`)?t.length-1:t.length,r=e.charAt(n);return r&&r!==`/`?null:e.slice(n)||`/`}function Ae(e,t=`/`){let{pathname:n,search:r=``,hash:i=``}=typeof e==`string`?T(e):e,a;return n?(n=Ie(n),a=n.startsWith(`/`)||n.startsWith(`\\`)?je(n.substring(1),`/`):je(n,t)):a=t,{pathname:a,search:Be(r),hash:Ve(i)}}function je(e,t){let n=Re(t).split(`/`);return e.split(`/`).forEach(e=>{e===`..`?n.length>1&&n.pop():e!==`.`&&n.push(e)}),n.length>1?n.join(`/`):`/`}function Me(e,t,n,r){return`Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(r)}].  Please separate it out to the \`to.${n}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function Ne(e){return e.filter((e,t)=>t===0||e.route.path&&e.route.path.length>0)}function Pe(e){let t=Ne(e);return t.map((e,n)=>n===t.length-1?e.pathname:e.pathnameBase)}function Fe(e,t,n,r=!1){let i;typeof e==`string`?i=T(e):(i={...e},C(!i.pathname||!i.pathname.includes(`?`),Me(`?`,`pathname`,`search`,i)),C(!i.pathname||!i.pathname.includes(`#`),Me(`#`,`pathname`,`hash`,i)),C(!i.search||!i.search.includes(`#`),Me(`#`,`search`,`hash`,i)));let a=e===``||i.pathname===``,o=a?`/`:i.pathname,s;if(o==null)s=n;else{let e=t.length-1;if(!r&&o.startsWith(`..`)){let t=o.split(`/`);for(;t[0]===`..`;)t.shift(),--e;i.pathname=t.join(`/`)}s=e>=0?t[e]:`/`}let c=Ae(i,s),l=o&&o!==`/`&&o.endsWith(`/`),u=(a||o===`.`)&&n.endsWith(`/`);return!c.pathname.endsWith(`/`)&&(l||u)&&(c.pathname+=`/`),c}var Ie=e=>e.replace(/[\\/]{2,}/g,`/`),Le=e=>Ie(e.join(`/`));function Re(e,t=0){let n=e.length;for(;n>t&&e.charCodeAt(n-1)===47;)n--;return n===e.length?e:e.slice(0,n)}var ze=e=>Re(e).replace(/^\/*/,`/`),Be=e=>!e||e===`?`?``:e.startsWith(`?`)?e:`?`+e,Ve=e=>!e||e===`#`?``:e.startsWith(`#`)?e:`#`+e,He=class{constructor(e,t,n,r=!1){this.status=e,this.statusText=t||``,this.internal=r,n instanceof Error?(this.data=n.toString(),this.error=n):this.data=n}};function Ue(e){return e!=null&&typeof e.status==`number`&&typeof e.statusText==`string`&&typeof e.internal==`boolean`&&`data`in e}function We(e){return Le(e.map(e=>e.route.path).filter(Boolean))||`/`}var Ge=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;function Ke(e,t){let n=e;if(typeof n!=`string`||!ne.test(n))return{absoluteURL:void 0,isExternal:!1,to:n};let r=n,i=!1;if(Ge)try{let e=new URL(window.location.href),r=re.test(n)?new URL(x(n,e.protocol)):new URL(n),a=O(r.pathname,t);r.origin===e.origin&&a!=null?n=a+r.search+r.hash:i=!0}catch{w(!1,`<Link to="${n}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:r,isExternal:i,to:n}}Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);var qe=new URL(`http://localhost`);function Je(e){if(e.createURL)return e.createURL(`/`);try{return new URL(e.createHref(`/`),qe)}catch{return qe}}function Ye(e,t){return e.origin===t.origin&&(e.origin!==`null`||e.protocol===t.protocol&&e.host===t.host)}function Xe(e,t){if(e.startsWith(`//`))return!0;let n=t.protocol.toLowerCase();return e.toLowerCase().startsWith(n)?t.host===``||e.slice(n.length).startsWith(`//`):!1}function Ze(e,t,n,r){let i=null;try{i=e==null?null:new URL(e,n)}catch{}let a=new URL(t,n),o=i!=null&&!Ye(i,n),s=!Ye(a,n);if(r===`reject`){if(o||s)throw Error(`External navigation is not allowed`)}else if(s&&(i==null||!Xe(e,i)||!Ye(i,a)))throw Error(`External navigation is not allowed`)}var Qe=[`POST`,`PUT`,`PATCH`,`DELETE`];new Set(Qe);var $e=[`GET`,...Qe];new Set($e);var et=[`about:`,`blob:`,`chrome:`,`chrome-untrusted:`,`content:`,`data:`,`devtools:`,`file:`,`filesystem:`,`javascript:`];function tt(e){try{return et.includes(new URL(e).protocol)}catch{return!1}}var nt=_.createContext(null);nt.displayName=`DataRouter`;var rt=_.createContext(null);rt.displayName=`DataRouterState`;var it=_.createContext(!1);function at(){return _.useContext(it)}var ot=_.createContext({isTransitioning:!1});ot.displayName=`ViewTransition`;var st=_.createContext(new Map);st.displayName=`Fetchers`;var ct=_.createContext(null);ct.displayName=`Await`;var lt=_.createContext(null);lt.displayName=`Navigation`;var ut=_.createContext(null);ut.displayName=`Location`;var dt=_.createContext({outlet:null,matches:[],isDataRoute:!1});dt.displayName=`Route`;var ft=_.createContext(null);ft.displayName=`RouteError`;var pt=`REACT_ROUTER_ERROR`,mt=`REDIRECT`,ht=`ROUTE_ERROR_RESPONSE`;function gt(e){if(e.startsWith(`${pt}:${mt}:{`))try{let t=JSON.parse(e.slice(28));if(typeof t==`object`&&t&&typeof t.status==`number`&&typeof t.statusText==`string`&&typeof t.location==`string`&&typeof t.reloadDocument==`boolean`&&typeof t.replace==`boolean`)return t}catch{}}function _t(e){if(e.startsWith(`${pt}:${ht}:{`))try{let t=JSON.parse(e.slice(40));if(typeof t==`object`&&t&&typeof t.status==`number`&&typeof t.statusText==`string`)return new He(t.status,t.statusText,t.data)}catch{}}function vt(e,{relative:t}={}){C(yt(),`useHref() may be used only in the context of a <Router> component.`);let{basename:n,navigator:r}=_.useContext(lt),{hash:i,pathname:a,search:o}=Et(e,{relative:t}),s=a;return n!==`/`&&(s=a===`/`?n:Le([n,a])),r.createHref({pathname:s,search:o,hash:i})}function yt(){return _.useContext(ut)!=null}function bt(){return C(yt(),`useLocation() may be used only in the context of a <Router> component.`),_.useContext(ut).location}var xt=`You should call navigate() in a React.useEffect(), not when your component is first rendered.`;function St(e){_.useContext(lt).static||_.useLayoutEffect(e)}function Ct(){let{isDataRoute:e}=_.useContext(dt);return e?Ut():wt()}function wt(){C(yt(),`useNavigate() may be used only in the context of a <Router> component.`);let e=_.useContext(nt),{basename:t,navigator:n}=_.useContext(lt),{matches:r}=_.useContext(dt),{pathname:i}=bt(),a=JSON.stringify(Pe(r)),o=_.useRef(!1);return St(()=>{o.current=!0}),_.useCallback((r,s={})=>{if(w(o.current,xt),!o.current)return;if(typeof r==`number`){n.go(r);return}let c=Fe(r,JSON.parse(a),i,s.relative===`path`);e==null&&t!==`/`&&(c.pathname=c.pathname===`/`?t:Le([t,c.pathname])),Ze(typeof r==`string`?r:le(r),n.createHref(c),Je(n),`reject`),(s.replace?n.replace:n.push)(c,s.state,s)},[t,n,a,i,e])}_.createContext(null);function Tt(){let{matches:e}=_.useContext(dt);return e[e.length-1]?.params??{}}function Et(e,{relative:t}={}){let{matches:n}=_.useContext(dt),{pathname:r}=bt(),i=JSON.stringify(Pe(n));return _.useMemo(()=>Fe(e,JSON.parse(i),r,t===`path`),[e,i,r,t])}function Dt(e,t){return Ot(e,t)}function Ot(e,t,n){C(yt(),`useRoutes() may be used only in the context of a <Router> component.`);let{navigator:r}=_.useContext(lt),{matches:i}=_.useContext(dt),a=i[i.length-1],o=a?a.params:{},s=a?a.pathname:`/`,c=a?a.pathnameBase:`/`,l=a&&a.route;{let e=l&&l.path||``;Gt(s,!l||e.endsWith(`*`)||e.endsWith(`*?`),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${s}" (under <Route path="${e}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${e}"> to <Route path="${e===`/`?`*`:`${e}/*`}">.`)}let u=bt(),d;if(t){let e=typeof t==`string`?T(t):t;C(c===`/`||e.pathname?.startsWith(c),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${c}" but pathname "${e.pathname}" was given in the \`location\` prop.`),d=e}else d=u;let f=d.pathname||`/`,p=f;if(c!==`/`){let e=c.replace(/^\//,``).split(`/`);p=`/`+f.replace(/^\//,``).split(`/`).slice(e.length).join(`/`)}let m=n&&n.state.matches.length?n.state.matches.map(e=>Object.assign(e,{route:n.manifest[e.route.id]||e.route})):fe(e,{pathname:p});w(l||m!=null,`No routes matched location "${d.pathname}${d.search}${d.hash}" `),w(m==null||m[m.length-1].route.element!==void 0||m[m.length-1].route.Component!==void 0||m[m.length-1].route.lazy!==void 0,`Matched leaf route at location "${d.pathname}${d.search}${d.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let h=Ft(m&&m.map(e=>Object.assign({},e,{params:Object.assign({},o,e.params),pathname:Le([c,r.encodeLocation?r.encodeLocation(e.pathname.replace(/%/g,`%25`).replace(/\?/g,`%3F`).replace(/#/g,`%23`)).pathname:e.pathname]),pathnameBase:e.pathnameBase===`/`?c:Le([c,r.encodeLocation?r.encodeLocation(e.pathnameBase.replace(/%/g,`%25`).replace(/\?/g,`%3F`).replace(/#/g,`%23`)).pathname:e.pathnameBase])})),i,n);return t&&h?_.createElement(ut.Provider,{value:{location:{pathname:`/`,search:``,hash:``,state:null,key:`default`,mask:void 0,...d},navigationType:`POP`}},h):h}function kt(){let e=Ht(),t=Ue(e)?`${e.status} ${e.statusText}`:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null,r=`rgba(200,200,200, 0.5)`,i={padding:`0.5rem`,backgroundColor:r},a={padding:`2px 4px`,backgroundColor:r},o=null;return console.error(`Error handled by React Router default ErrorBoundary:`,e),o=_.createElement(_.Fragment,null,_.createElement(`p`,null,`💿 Hey developer 👋`),_.createElement(`p`,null,`You can provide a way better UX than this when your app throws errors by providing your own `,_.createElement(`code`,{style:a},`ErrorBoundary`),` or`,` `,_.createElement(`code`,{style:a},`errorElement`),` prop on your route.`)),_.createElement(_.Fragment,null,_.createElement(`h2`,null,`Unexpected Application Error!`),_.createElement(`h3`,{style:{fontStyle:`italic`}},t),n?_.createElement(`pre`,{style:i},n):null,o)}var At=_.createElement(kt,null),jt=class extends _.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||t.revalidation!==`idle`&&e.revalidation===`idle`?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error===void 0?t.error:e.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){this.props.onError?this.props.onError(e,t):console.error(`React Router caught the following error during render`,e)}render(){let e=this.state.error;if(this.context&&typeof e==`object`&&e&&`digest`in e&&typeof e.digest==`string`){let t=_t(e.digest);t&&(e=t)}let t=e===void 0?this.props.children:_.createElement(dt.Provider,{value:this.props.routeContext},_.createElement(ft.Provider,{value:e,children:this.props.component}));return this.context?_.createElement(Nt,{error:e},t):t}};jt.contextType=it;var Mt=new WeakMap;function Nt({children:e,error:t}){let{basename:n,navigator:r}=_.useContext(lt);if(typeof t==`object`&&t&&`digest`in t&&typeof t.digest==`string`){let e=gt(t.digest);if(e){let i=Mt.get(t);if(i)throw i;let a=Ke(e.location,n),o=a.absoluteURL||a.to;if(Ze(e.location,o,Je(r),`allow-explicit`),tt(o))throw Error(`Invalid redirect location`);if(Ge&&!Mt.get(t)){if(a.isExternal||e.reloadDocument)window.location.href=o;else{let n=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(a.to,{replace:e.replace}));throw Mt.set(t,n),n}}return _.createElement(`meta`,{httpEquiv:`refresh`,content:`0;url=${o}`})}}return e}function Pt({routeContext:e,match:t,children:n}){let r=_.useContext(nt);return r&&r.static&&r.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(r.staticContext._deepestRenderedBoundaryId=t.route.id),_.createElement(dt.Provider,{value:e},n)}function Ft(e,t=[],n){let r=n?.state;if(e==null){if(!r)return null;if(r.errors)e=r.matches;else if(t.length===0&&!r.initialized&&r.matches.length>0)e=r.matches;else return null}let i=e,a=r?.errors;if(a!=null){let e=i.findIndex(e=>e.route.id&&a?.[e.route.id]!==void 0);C(e>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(a).join(`,`)}`),i=i.slice(0,Math.min(i.length,e+1))}let o=!1,s=-1;if(n&&r){o=r.renderFallback;for(let e=0;e<i.length;e++){let t=i[e];if((t.route.HydrateFallback||t.route.hydrateFallbackElement)&&(s=e),t.route.id){let{loaderData:e,errors:a}=r,c=t.route.loader&&!e.hasOwnProperty(t.route.id)&&(!a||a[t.route.id]===void 0);if(t.route.lazy||c){n.isStatic&&(o=!0),i=s>=0?i.slice(0,s+1):[i[0]];break}}}}let c=n?.onError,l=r&&c?(e,t)=>{c(e,{location:r.location,params:r.matches?.[0]?.params??{},pattern:We(r.matches),errorInfo:t})}:void 0;return i.reduceRight((e,n,c)=>{let u,d=!1,f=null,p=null;r&&(u=a&&n.route.id?a[n.route.id]:void 0,f=n.route.errorElement||At,o&&(s<0&&c===0?(Gt(`route-fallback`,!1,"No `HydrateFallback` element provided to render during initial hydration"),d=!0,p=null):s===c&&(d=!0,p=n.route.hydrateFallbackElement||null)));let m=t.concat(i.slice(0,c+1)),h=()=>{let t;return t=u?f:d?p:n.route.Component?_.createElement(n.route.Component,null):n.route.element?n.route.element:e,_.createElement(Pt,{match:n,routeContext:{outlet:e,matches:m,isDataRoute:r!=null},children:t})};return r&&(n.route.ErrorBoundary||n.route.errorElement||c===0)?_.createElement(jt,{location:r.location,revalidation:r.revalidation,component:f,error:u,children:h(),routeContext:{outlet:null,matches:m,isDataRoute:!0},onError:l}):h()},null)}function It(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Lt(e){let t=_.useContext(nt);return C(t,It(e)),t}function Rt(e){let t=_.useContext(rt);return C(t,It(e)),t}function zt(e){let t=_.useContext(dt);return C(t,It(e)),t}function Bt(e){let t=zt(e),n=t.matches[t.matches.length-1];return C(n.route.id,`${e} can only be used on routes that contain a unique "id"`),n.route.id}function Vt(){return Bt(`useRouteId`)}function Ht(){let e=_.useContext(ft),t=Rt(`useRouteError`),n=Bt(`useRouteError`);return e===void 0?t.errors?.[n]:e}function Ut(){let{router:e}=Lt(`useNavigate`),t=Bt(`useNavigate`),n=_.useRef(!1);return St(()=>{n.current=!0}),_.useCallback(async(r,i={})=>{w(n.current,xt),n.current&&(typeof r==`number`?await e.navigate(r):await e.navigate(r,{fromRouteId:t,...i}))},[e,t])}var Wt={};function Gt(e,t,n){!t&&!Wt[e]&&(Wt[e]=!0,w(!1,n))}_.memo(Kt);function Kt({routes:e,manifest:t,future:n,state:r,isStatic:i,onError:a}){return Ot(e,void 0,{manifest:t,state:r,isStatic:i,onError:a,future:n})}function qt({to:e,replace:t,state:n,relative:r}){C(yt(),`<Navigate> may be used only in the context of a <Router> component.`);let{static:i,navigator:a}=_.useContext(lt);w(!i,`<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.`);let{matches:o}=_.useContext(dt),{pathname:s}=bt(),c=Ct(),l=Fe(e,Pe(o),s,r===`path`);Ze(typeof e==`string`?e:le(e),a.createHref(l),Je(a),`reject`);let u=JSON.stringify(l);return _.useEffect(()=>{c(JSON.parse(u),{replace:t,state:n,relative:r})},[c,u,r,t,n]),null}function Jt(e){C(!1,`A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.`)}function Yt({basename:e=`/`,children:t=null,location:n,navigationType:r=`POP`,navigator:i,static:a=!1,useTransitions:o}){C(!yt(),`You cannot render a <Router> inside another <Router>. You should never have more than one in your app.`);let s=e.replace(/^\/*/,`/`),c=_.useMemo(()=>({basename:s,navigator:i,static:a,useTransitions:o,future:{}}),[s,i,a,o]);typeof n==`string`&&(n=T(n));let{pathname:l=`/`,search:u=``,hash:d=``,state:f=null,key:p=`default`,mask:m}=n,h=_.useMemo(()=>{let e=O(l,s);return e==null?null:{location:{pathname:e,search:u,hash:d,state:f,key:p,mask:m},navigationType:r}},[s,l,u,d,f,p,r,m]);return w(h!=null,`<Router basename="${s}"> is not able to match the URL "${l}${u}${d}" because it does not start with the basename, so the <Router> won't render anything.`),h==null?null:_.createElement(lt.Provider,{value:c},_.createElement(ut.Provider,{children:t,value:h}))}function Xt({children:e,location:t}){return Dt(Zt(e),t)}_.Component;function Zt(e,t=[]){let n=[];return _.Children.forEach(e,(e,r)=>{if(!_.isValidElement(e))return;let i=[...t,r];if(e.type===_.Fragment){n.push.apply(n,Zt(e.props.children,i));return}C(e.type===Jt,`[${typeof e.type==`string`?e.type:e.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),C(!e.props.index||!e.props.children,`An index route cannot have child routes.`);let a={id:e.props.id||i.join(`-`),caseSensitive:e.props.caseSensitive,element:e.props.element,Component:e.props.Component,index:e.props.index,path:e.props.path,middleware:e.props.middleware,loader:e.props.loader,action:e.props.action,hydrateFallbackElement:e.props.hydrateFallbackElement,HydrateFallback:e.props.HydrateFallback,errorElement:e.props.errorElement,ErrorBoundary:e.props.ErrorBoundary,hasErrorBoundary:e.props.hasErrorBoundary===!0||e.props.ErrorBoundary!=null||e.props.errorElement!=null,shouldRevalidate:e.props.shouldRevalidate,handle:e.props.handle,lazy:e.props.lazy};e.props.children&&(a.children=Zt(e.props.children,i)),n.push(a)}),n}var Qt=`get`,$t=`application/x-www-form-urlencoded`;function en(e){return typeof HTMLElement<`u`&&e instanceof HTMLElement}function tn(e){return en(e)&&e.tagName.toLowerCase()===`button`}function k(e){return en(e)&&e.tagName.toLowerCase()===`form`}function nn(e){return en(e)&&e.tagName.toLowerCase()===`input`}function rn(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function an(e,t){return e.button===0&&(!t||t===`_self`)&&!rn(e)}function on(e=``){return new URLSearchParams(typeof e==`string`||Array.isArray(e)||e instanceof URLSearchParams?e:Object.keys(e).reduce((t,n)=>{let r=e[n];return t.concat(Array.isArray(r)?r.map(e=>[n,e]):[[n,r]])},[]))}function sn(e,t){let n=on(e);return t&&t.forEach((e,r)=>{n.has(r)||t.getAll(r).forEach(e=>{n.append(r,e)})}),n}var cn=null;function ln(){if(cn===null)try{new FormData(document.createElement(`form`),0),cn=!1}catch{cn=!0}return cn}var un=new Set([`application/x-www-form-urlencoded`,`multipart/form-data`,`text/plain`]);function dn(e){return e!=null&&!un.has(e)?(w(!1,`"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${$t}"`),null):e}function fn(e,t){let n,r,i,a,o;if(k(e)){let o=e.getAttribute(`action`);r=o?O(o,t):null,n=e.getAttribute(`method`)||Qt,i=dn(e.getAttribute(`enctype`))||$t,a=new FormData(e)}else if(tn(e)||nn(e)&&(e.type===`submit`||e.type===`image`)){let o=e.form;if(o==null)throw Error(`Cannot submit a <button> or <input type="submit"> without a <form>`);let s=e.getAttribute(`formaction`)||o.getAttribute(`action`);if(r=s?O(s,t):null,n=e.getAttribute(`formmethod`)||o.getAttribute(`method`)||Qt,i=dn(e.getAttribute(`formenctype`))||dn(o.getAttribute(`enctype`))||$t,a=new FormData(o,e),!ln()){let{name:t,type:n,value:r}=e;if(n===`image`){let e=t?`${t}.`:``;a.append(`${e}x`,`0`),a.append(`${e}y`,`0`)}else t&&a.append(t,r)}}else if(en(e))throw Error(`Cannot submit element that is not <form>, <button>, or <input type="submit|image">`);else n=Qt,r=null,i=$t,o=e;return a&&i===`text/plain`&&(o=a,a=void 0),{action:r,method:n.toLowerCase(),encType:i,formData:a,body:o}}Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);function pn(e,t){if(e===!1||e==null)throw Error(t)}function mn(e,t,n,r){let i=typeof e==`string`?new URL(e,typeof window>`u`?`server://singlefetch/`:window.location.origin):e;return i.pathname=n?i.pathname.endsWith(`/`)?`${i.pathname}_.${r}`:`${i.pathname}.${r}`:i.pathname===`/`?`_root.${r}`:t&&O(i.pathname,t)===`/`?`${Re(t)}/_root.${r}`:`${Re(i.pathname)}.${r}`,i}async function hn(e,t){if(e.id in t)return t[e.id];try{let n=await te(()=>import(e.module),[]);return t[e.id]=n,n}catch(t){return console.error(`Error loading route module \`${e.module}\`, reloading page...`),console.error(t),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function gn(e){return e!=null&&typeof e.page==`string`}function _n(e){return e==null?!1:e.href==null?e.rel===`preload`&&typeof e.imageSrcSet==`string`&&typeof e.imageSizes==`string`:typeof e.rel==`string`&&typeof e.href==`string`}async function vn(e,t,n){return Cn((await Promise.all(e.map(async e=>{let r=t.routes[e.route.id];if(r){let e=await hn(r,n);return e.links?e.links():[]}return[]}))).flat(1).filter(_n).filter(e=>e.rel===`stylesheet`||e.rel===`preload`).map(e=>e.rel===`stylesheet`?{...e,rel:`prefetch`,as:`style`}:{...e,rel:`prefetch`}))}function yn(e,t,n,r,i,a){let o=(e,t)=>!n[t]||e.route.id!==n[t].route.id,s=(e,t)=>n[t].pathname!==e.pathname||n[t].route.path?.endsWith(`*`)&&n[t].params[`*`]!==e.params[`*`];return a===`assets`?t.filter((e,t)=>o(e,t)||s(e,t)):a===`data`?t.filter((t,a)=>{let c=r.routes[t.route.id];if(!c||!c.hasLoader)return!1;if(o(t,a)||s(t,a))return!0;if(t.route.shouldRevalidate){let r=t.route.shouldRevalidate({currentUrl:new URL(i.pathname+i.search+i.hash,window.origin),currentParams:n[0]?.params||{},nextUrl:new URL(e,window.origin),nextParams:t.params,defaultShouldRevalidate:!0});if(typeof r==`boolean`)return r}return!0}):[]}function bn(e,t,{includeHydrateFallback:n}={}){return xn(e.map(e=>{let r=t.routes[e.route.id];if(!r)return[];let i=[r.module];return r.clientActionModule&&(i=i.concat(r.clientActionModule)),r.clientLoaderModule&&(i=i.concat(r.clientLoaderModule)),n&&r.hydrateFallbackModule&&(i=i.concat(r.hydrateFallbackModule)),r.imports&&(i=i.concat(r.imports)),i}).flat(1))}function xn(e){return[...new Set(e)]}function Sn(e){let t={},n=Object.keys(e).sort();for(let r of n)t[r]=e[r];return t}function Cn(e,t){let n=new Set,r=new Set(t);return e.reduce((e,i)=>{if(t&&!gn(i)&&i.as===`script`&&i.href&&r.has(i.href))return e;let a=JSON.stringify(Sn(i));return n.has(a)||(n.add(a),e.push({key:a,link:i})),e},[])}function wn(){let e=_.useContext(nt);return pn(e,`You must render this element inside a <DataRouterContext.Provider> element`),e}function Tn(){let e=_.useContext(rt);return pn(e,`You must render this element inside a <DataRouterStateContext.Provider> element`),e}var En=_.createContext(void 0);En.displayName=`FrameworkContext`;function Dn(){let e=_.useContext(En);return pn(e,`You must render this element inside a <HydratedRouter> element`),e}function On(e,t){let n=_.useContext(En),[r,i]=_.useState(!1),[a,o]=_.useState(!1),{onFocus:s,onBlur:c,onMouseEnter:l,onMouseLeave:u,onTouchStart:d}=t,f=_.useRef(null);_.useEffect(()=>{if(e===`render`&&o(!0),e===`viewport`){let e=new IntersectionObserver(e=>{e.forEach(e=>{o(e.isIntersecting)})},{threshold:.5});return f.current&&e.observe(f.current),()=>{e.disconnect()}}},[e]),_.useEffect(()=>{if(r){let e=setTimeout(()=>{o(!0)},100);return()=>{clearTimeout(e)}}},[r]);let p=()=>{i(!0)},m=()=>{i(!1),o(!1)};return n?e===`intent`?[a,f,{onFocus:kn(s,p),onBlur:kn(c,m),onMouseEnter:kn(l,p),onMouseLeave:kn(u,m),onTouchStart:kn(d,p)}]:[a,f,{}]:[!1,f,{}]}function kn(e,t){return n=>{e&&e(n),n.defaultPrevented||t(n)}}function An({page:e,...t}){let n=at(),{nonce:r}=Dn(),{router:i}=wn(),a=_.useMemo(()=>fe(i.routes,e,i.basename),[i.routes,e,i.basename]);return a?(t.nonce==null&&r&&(t={...t,nonce:r}),n?_.createElement(Mn,{page:e,matches:a,...t}):_.createElement(Nn,{page:e,matches:a,...t})):null}function jn(e){let{manifest:t,routeModules:n}=Dn(),[r,i]=_.useState([]);return _.useEffect(()=>{let r=!1;return vn(e,t,n).then(e=>{r||i(e)}),()=>{r=!0}},[e,t,n]),r}function Mn({page:e,matches:t,...n}){let r=bt(),{future:i}=Dn(),{basename:a}=wn(),o=_.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=mn(e,a,i.v8_trailingSlashAwareDataRequests,`rsc`),o=!1,s=[];for(let e of t)typeof e.route.shouldRevalidate==`function`?o=!0:s.push(e.route.id);return o&&s.length>0&&n.searchParams.set(`_routes`,s.join(`,`)),[n.pathname+n.search]},[a,i.v8_trailingSlashAwareDataRequests,e,r,t]);return _.createElement(_.Fragment,null,o.map(e=>_.createElement(`link`,{key:e,rel:`prefetch`,as:`fetch`,href:e,...n})))}function Nn({page:e,matches:t,...n}){let r=bt(),{future:i,manifest:a,routeModules:o}=Dn(),{basename:s}=wn(),{loaderData:c,matches:l}=Tn(),u=_.useMemo(()=>yn(e,t,l,a,r,`data`),[e,t,l,a,r]),d=_.useMemo(()=>yn(e,t,l,a,r,`assets`),[e,t,l,a,r]),f=_.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=new Set,l=!1;if(t.forEach(e=>{let t=a.routes[e.route.id];t&&t.hasLoader&&(!u.some(t=>t.route.id===e.route.id)&&e.route.id in c&&o[e.route.id]?.shouldRevalidate||t.hasClientLoader?l=!0:n.add(e.route.id))}),n.size===0)return[];let d=mn(e,s,i.v8_trailingSlashAwareDataRequests,`data`);return l&&n.size>0&&d.searchParams.set(`_routes`,t.filter(e=>n.has(e.route.id)).map(e=>e.route.id).join(`,`)),[d.pathname+d.search]},[s,i.v8_trailingSlashAwareDataRequests,c,r,a,u,t,e,o]),p=_.useMemo(()=>bn(d,a),[d,a]),m=jn(d);return _.createElement(_.Fragment,null,f.map(e=>_.createElement(`link`,{key:e,rel:`prefetch`,as:`fetch`,href:e,...n})),p.map(e=>_.createElement(`link`,{key:e,rel:`modulepreload`,href:e,...n})),m.map(({key:e,link:t})=>_.createElement(`link`,{key:e,nonce:n.nonce,...t,crossOrigin:t.crossOrigin??n.crossOrigin})))}function Pn(...e){return t=>{e.forEach(e=>{typeof e==`function`?e(t):e!=null&&(e.current=t)})}}_.Component;var Fn=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;try{Fn&&(window.__reactRouterVersion=`7.18.4`)}catch{}function In({basename:e,children:t,useTransitions:n,window:r}){let i=_.useRef();i.current??=ae({window:r,v5Compat:!0});let a=i.current,[o,s]=_.useState({action:a.action,location:a.location}),c=_.useCallback(e=>{n===!1?s(e):_.startTransition(()=>s(e))},[n]);return _.useLayoutEffect(()=>a.listen(c),[a,c]),_.createElement(Yt,{basename:e,children:t,location:o.location,navigationType:o.action,navigator:a,useTransitions:n})}var A=_.forwardRef(function({onClick:e,discover:t=`render`,prefetch:n=`none`,relative:r,reloadDocument:i,replace:a,mask:o,state:s,target:c,to:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f,...p},m){let{basename:h,navigator:g,useTransitions:v}=_.useContext(lt),y=typeof l==`string`&&ne.test(l),b=Ke(l,h);l=b.to;let ee=vt(l,{relative:r}),te=bt(),re=null;if(o){let e=Fe(o,[],te.mask?te.mask.pathname:`/`,!0);h!==`/`&&(e.pathname=e.pathname===`/`?h:Le([h,e.pathname])),re=g.createHref(e)}let[x,ie,S]=On(n,p),ae=Vn(l,{replace:a,mask:o,state:s,target:c,preventScrollReset:u,relative:r,viewTransition:d,defaultShouldRevalidate:f,useTransitions:v});function C(t){e&&e(t),t.defaultPrevented||ae(t)}let w=!(b.isExternal||i),oe=_.createElement(`a`,{...p,...S,href:(w?re:void 0)||b.absoluteURL||ee,onClick:w?C:e,ref:Pn(m,ie),target:c,"data-discover":!y&&t===`render`?`true`:void 0});return x&&!y?_.createElement(_.Fragment,null,oe,_.createElement(An,{page:ee})):oe});A.displayName=`Link`;var Ln=_.forwardRef(function({"aria-current":e=`page`,caseSensitive:t=!1,className:n=``,end:r=!1,style:i,to:a,viewTransition:o,children:s,...c},l){let u=Et(a,{relative:c.relative}),d=bt(),f=_.useContext(rt),{navigator:p,basename:m}=_.useContext(lt),h=f!=null&&qn(u)&&o===!0,g=p.encodeLocation?p.encodeLocation(u).pathname:u.pathname,v=d.pathname,y=f&&f.navigation&&f.navigation.location?f.navigation.location.pathname:null;t||(v=v.toLowerCase(),y=y?y.toLowerCase():null,g=g.toLowerCase()),y&&m&&(y=O(y,m)||y);let b=g!==`/`&&g.endsWith(`/`)?g.length-1:g.length,ee=v===g||!r&&v.startsWith(g)&&v.charAt(b)===`/`,te=y!=null&&(y===g||!r&&y.startsWith(g)&&y.charAt(g.length)===`/`),ne={isActive:ee,isPending:te,isTransitioning:h},re=ee?e:void 0,x;x=typeof n==`function`?n(ne):[n,ee?`active`:null,te?`pending`:null,h?`transitioning`:null].filter(Boolean).join(` `);let ie=typeof i==`function`?i(ne):i;return _.createElement(A,{...c,"aria-current":re,className:x,ref:l,style:ie,to:a,viewTransition:o},typeof s==`function`?s(ne):s)});Ln.displayName=`NavLink`;var Rn=_.forwardRef(({discover:e=`render`,fetcherKey:t,navigate:n,reloadDocument:r,replace:i,state:a,method:o=Qt,action:s,onSubmit:c,relative:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f,...p},m)=>{let{useTransitions:h}=_.useContext(lt),g=Gn(),v=Kn(s,{relative:l}),y=o.toLowerCase()===`get`?`get`:`post`,b=typeof s==`string`&&ne.test(s);return _.createElement(`form`,{ref:m,method:y,action:v,onSubmit:r?c:e=>{if(c&&c(e),e.defaultPrevented)return;e.preventDefault();let r=e.nativeEvent.submitter,s=r?.getAttribute(`formmethod`)||o,p=()=>g(r||e.currentTarget,{fetcherKey:t,method:s,navigate:n,replace:i,state:a,relative:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f});h&&n!==!1?_.startTransition(()=>p()):p()},...p,"data-discover":!b&&e===`render`?`true`:void 0})});Rn.displayName=`Form`;function zn(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Bn(e){let t=_.useContext(nt);return C(t,zn(e)),t}function Vn(e,{target:t,replace:n,mask:r,state:i,preventScrollReset:a,relative:o,viewTransition:s,defaultShouldRevalidate:c,useTransitions:l}={}){let u=Ct(),d=bt(),f=Et(e,{relative:o});return _.useCallback(p=>{if(an(p,t)){p.preventDefault();let t=n===void 0?le(d)===le(f):n,m=()=>u(e,{replace:t,mask:r,state:i,preventScrollReset:a,relative:o,viewTransition:s,defaultShouldRevalidate:c});l?_.startTransition(()=>m()):m()}},[d,u,f,n,r,i,t,e,a,o,s,c,l])}function Hn(e){w(typeof URLSearchParams<`u`,"You cannot use the `useSearchParams` hook in a browser that does not support the URLSearchParams API. If you need to support Internet Explorer 11, we recommend you load a polyfill such as https://github.com/ungap/url-search-params.");let t=_.useRef(on(e)),n=_.useRef(!1),r=bt(),i=_.useMemo(()=>sn(r.search,n.current?null:t.current),[r.search]),a=Ct();return[i,_.useCallback((e,t)=>{let r=on(typeof e==`function`?e(new URLSearchParams(i)):e);n.current=!0,a(`?`+r,t)},[a,i])]}var Un=0,Wn=()=>`__${String(++Un)}__`;function Gn(){let{router:e}=Bn(`useSubmit`),{basename:t}=_.useContext(lt),n=Vt(),r=e.fetch,i=e.navigate;return _.useCallback(async(e,a={})=>{let{action:o,method:s,encType:c,formData:l,body:u}=fn(e,t);if(a.navigate===!1){let e=a.fetcherKey||Wn();await r(e,n,a.action||o,{defaultShouldRevalidate:a.defaultShouldRevalidate,preventScrollReset:a.preventScrollReset,formData:l,body:u,formMethod:a.method||s,formEncType:a.encType||c,flushSync:a.flushSync})}else await i(a.action||o,{defaultShouldRevalidate:a.defaultShouldRevalidate,preventScrollReset:a.preventScrollReset,formData:l,body:u,formMethod:a.method||s,formEncType:a.encType||c,replace:a.replace,state:a.state,fromRouteId:n,flushSync:a.flushSync,viewTransition:a.viewTransition})},[r,i,t,n])}function Kn(e,{relative:t}={}){let{basename:n}=_.useContext(lt),r=_.useContext(dt);C(r,`useFormAction must be used inside a RouteContext`);let[i]=r.matches.slice(-1),a={...Et(e||`.`,{relative:t})},o=bt();if(e==null){a.search=o.search;let e=new URLSearchParams(a.search),t=e.getAll(`index`);if(t.some(e=>e===``)){e.delete(`index`),t.filter(e=>e).forEach(t=>e.append(`index`,t));let n=e.toString();a.search=n?`?${n}`:``}}return(!e||e===`.`)&&i.route.index&&(a.search=a.search?a.search.replace(/^\?/,`?index&`):`?index`),n!==`/`&&(a.pathname=a.pathname===`/`?n:Le([n,a.pathname])),le(a)}function qn(e,{relative:t}={}){let n=_.useContext(ot);C(n!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:r}=Bn(`useViewTransitionState`),i=Et(e,{relative:t});if(!n.isTransitioning)return!1;let a=O(n.currentLocation.pathname,r)||n.currentLocation.pathname,o=O(n.nextLocation.pathname,r)||n.nextLocation.pathname;return Ee(i.pathname,o)!=null||Ee(i.pathname,a)!=null}var Jn=`https://abacus.jasoncameron.dev`,Yn=`hujhkukkyjkuy-lohas-life-forum`,Xn=[`fb`,`tg`,`xhs`,`wa`,`ig`,`direct`,`other`],Zn=`lohas-an-session`,Qn=`lohas-an-src`,$n=`lohas-an-notrack`;function er(e,t){try{return e()}catch{return t}}function tr(){let e=location.hostname;return e===`localhost`||e===`127.0.0.1`||e===``||e.endsWith(`.local`)}function nr(e){let t=new URLSearchParams(location.search).get(e);if(t)return t;let n=location.hash||``,r=n.indexOf(`?`);return r>=0?new URLSearchParams(n.slice(r+1)).get(e):null}function rr(){let e=nr(`notrack`);return e===`1`&&er(()=>localStorage.setItem($n,`1`),void 0),e===`0`&&er(()=>localStorage.removeItem($n),void 0),tr()?!0:er(()=>localStorage.getItem($n)===`1`,!1)}function ir(e){let t=e.replace(/[^A-Za-z0-9_.-]+/g,`_`).replace(/_+/g,`_`).replace(/^_|_$/g,``);return t.length<3&&(t=(t+`___`).slice(0,3)),t.slice(0,64)}function ar(){return new Date(Date.now()+288e5).toISOString().slice(0,10).replace(/-/g,``)}function or(e){let t=`${Jn}/hit/${Yn}/${ir(e)}`;er(()=>{fetch(t,{mode:`cors`,keepalive:!0,credentials:`omit`}).catch(()=>{})},void 0)}function sr(e){let t=e.replace(/^\/+|\/+$/g,``);return t?t.replace(/\//g,`_`):`home`}function cr(e){if(!e)return null;let t=e.toLowerCase().trim();return[`fb`,`facebook`,`meta`].includes(t)?`fb`:[`tg`,`telegram`].includes(t)?`tg`:[`xhs`,`xiaohongshu`,`rednote`,`red`].includes(t)?`xhs`:[`wa`,`whatsapp`].includes(t)?`wa`:[`ig`,`instagram`].includes(t)?`ig`:`other`}function lr(){let e=document.referrer;return e?/facebook\.com|fb\.com|fb\.me/i.test(e)?`fb`:/t\.me|telegram/i.test(e)?`tg`:/xiaohongshu|xhslink/i.test(e)?`xhs`:/instagram/i.test(e)?`ig`:/whatsapp|wa\.me/i.test(e)?`wa`:e.includes(location.host)?`direct`:`other`:`direct`}var ur=!1;function dr(){if(ur=!rr(),!ur)return;let e=cr(nr(`src`)||nr(`utm_source`));if(!er(()=>sessionStorage.getItem(Zn),null)){er(()=>sessionStorage.setItem(Zn,String(Date.now())),void 0);let t=e||lr();er(()=>sessionStorage.setItem(Qn,t),void 0);let n=ar();or(`visits_total`),or(`d${n}_visits`),or(`src_${t}`),or(`d${n}_src_${t}`)}}var fr=``;function pr(e){if(!ur||e===fr||(fr=e,e.startsWith(`/stats`)))return;let t=sr(e);or(`pv_total`),or(`d${ar()}_pv`),or(`pv_${t}`)}function mr(e,t){ur&&(or(`evt_${e}`),or(`d${ar()}_evt_${e}`),t&&or(`evt_${e}_${t}`),window.goatcounter?.count?.({path:`evt-${e}${t?`-`+t:``}`,title:e,event:!0}))}async function hr(e){try{let t=await fetch(`${Jn}/get/${Yn}/${ir(e)}`,{credentials:`omit`});if(t.status===404)return 0;if(t.status===429)return-429;if(!t.ok)return-1;let n=await t.json();return typeof n.value==`number`?n.value:0}catch{return-1}}function gr(e=0){return new Date(Date.now()+288e5-e*86400*1e3).toISOString().slice(0,10).replace(/-/g,``)}var _r=[`生活`,`医疗`,`饮食`,`休闲海旁`],vr=[{id:`p123`,title:`今日問題｜星期二大致多雲，有幾陣驟雨，晚上沿岸有薄霧——返工行康城站／商場天橋，袋裡有一樣嘢好多人唔記得帶？👟`,body:`❓今日問題：12月8日（二）天文台話潮濕偏南氣流正為廣東沿岸帶來驟雨。此外，現時位於華南北部的一道冷鋒正逐漸向南移動，預料會在明日橫過廣東沿岸。本港地區今日天氣預測：大致多雲，有幾陣驟雨，晚上沿岸有薄霧。吹輕微至和緩南至東南風。朝早返工行去康城站／商場天橋一陣，袋裡有一樣嘢好多人唔記得帶，你估係咩？

✅ 答案：輕便防水鞋套（袋得落；今日有幾陣驟雨，顯著降雨概率中，行康城站／商場天橋無篷位，鞋容易濕；晚上沿岸有薄霧，路面都易濕滑；唔硬銷品牌）

「帶咗遮就得」最易中伏：今日大致多雲，有幾陣驟雨，晚上沿岸有薄霧，吹輕微至和緩南至東南風。遮擋到上身，鞋同襪仍然會濕。行康城站／商場天橋一陣，好多人只記電話同遮，防水鞋套反而留喺屋企。

點解今日特別要講？（根據今日天文台公開資料，只適用於 12月8日）
1️⃣ 今日大致多雲；有幾陣驟雨；晚上沿岸有薄霧；吹輕微至和緩南至東南風；顯著降雨概率中
2️⃣ 南至東南風 2 至 3 級；氣溫約 25–27°C；相對濕度約 80–95%
3️⃣ 早上將軍澳約 24°C；天文台約 25°C、相對濕度約 94%；京士柏 UV 過去一小時約 0.4（低）（約 10:02）
4️⃣ 現時並無特別天氣警告生效；展望明日漸轉吹東北風，有幾陣驟雨，稍後氣溫顯著下降；隨後一兩日多雲有雨，市區最低氣溫約 16、17 度，新界相當清涼

👟 康城小貼士（生活經驗分享）
• 袋裡放一對輕便防水鞋套：今日有幾陣驟雨，行天橋無篷位，鞋最易濕；入商場除低放入袋
• 今日氣溫約 25–27 度，相對濕度約 80–95%，將軍澳朝早已約 24 度，潮濕加上驟雨，鞋濕咗好耐先乾
• 顯著降雨概率中，唔好當「一兩陣」就唔使理；晚上沿岸有薄霧，行天橋留意濕滑路面同視線
• 明日冷鋒靠近、轉東北風、氣溫顯著下降，出行可以再睇天氣加減
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日出門有冇帶防水鞋套？留言：A 成日帶／B 出街先想起／C 留喺屋企先醒 🙋

想知商戶試投／露出位（自助）：
https://hujhkukkyjkuy.github.io/lohas-life-forum/#/rates

#今日問題 #防水鞋套 #鞋套 #驟雨 #薄霧 #康城站 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`👟`,likes:0,commentsCount:0,createdAt:`2026-12-08T10:30:00+08:00`,tags:[`今日問題`,`防水鞋套`,`鞋套`,`驟雨`,`薄霧`,`康城`],coverEmoji:`👟`,gradient:`linear-gradient(135deg, #f8fafc, #ecfdf3)`,disclaimer:`非廣告；天氣以香港天文台當日公布為準，只適用於 2026年12月8日。提醒僅供參考，請自行判斷。`},{id:`p122`,title:`今日問題｜星期一大致多雲，有一兩陣驟雨，早晚沿岸有霧，日間部分時間天色明朗及炎熱——返工行康城站／商場天橋，袋裡有一樣嘢好多人唔記得帶？🪭`,body:`❓今日問題：12月7日（一）天文台話潮濕偏南氣流正影響廣東沿岸。此外，一個低壓區影響南海中部。本港地區今日天氣預測：大致多雲，有一兩陣驟雨。早晚沿岸有霧。日間部分時間天色明朗及炎熱。吹和緩南至東南風，初時高地風勢清勁。朝早返工行去康城站／商場天橋一陣，袋裡有一樣嘢好多人唔記得帶，你估係咩？

✅ 答案：摺扇／布摺扇（袋得落；今日日間炎熱又潮濕，相對濕度高，行康城站／商場天橋一陣容易覺得焗；唔硬銷品牌）

「已經 12 月，摺扇留喺屋企」最易中伏：今日大致多雲，有一兩陣驟雨，早晚沿岸有霧，日間部分時間天色明朗及炎熱，吹和緩南至東南風。行康城站／商場天橋一陣，天氣一熱一濕先覺焗，好多人只記電話，摺扇反而留喺屋企。

點解今日特別要講？（根據今日天文台公開資料，只適用於 12月7日）
1️⃣ 今日大致多雲；有一兩陣驟雨；早晚沿岸有霧；日間部分時間天色明朗及炎熱；吹和緩南至東南風，初時高地風勢清勁；顯著降雨概率低
2️⃣ 南至東南風 3 至 4 級，初時高地 5 級；氣溫約 25–28°C；相對濕度約 80–95%
3️⃣ 早上將軍澳約 25°C；天文台約 26°C、相對濕度約 90%；京士柏 UV 過去一小時約 0.7（低）（約 10:02）
4️⃣ 現時並無特別天氣警告生效；展望明日仍然潮濕，早晚能見度較低，日間炎熱；星期三漸轉吹東北風，有幾陣驟雨，氣溫逐漸下降；隨後一兩日清涼及有幾陣雨，最低氣溫約 17 度左右

🪭 康城小貼士（生活經驗分享）
• 袋裡放把摺扇：今日日間炎熱又潮濕，行天橋一陣先用得着；入商場再收起
• 今日氣溫約 25–28 度，相對濕度約 80–95%，將軍澳朝早已約 25 度，唔好當 12 月就一定唔使扇
• 有一兩陣驟雨，顯著降雨概率雖低，無篷位都可能捱一場；早晚沿岸有霧，行天橋留意路面同視線
• 明日仍然潮濕、日間炎熱；星期三轉東北風有驟雨、氣溫下降，出行可以再睇天氣加減
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日出門有冇帶摺扇？留言：A 成日帶／B 出街先想起／C 留喺屋企先醒 🙋

想知商戶試投／露出位（自助）：
https://hujhkukkyjkuy.github.io/lohas-life-forum/#/rates

#今日問題 #摺扇 #布摺扇 #日間炎熱 #潮濕 #沿岸有霧 #康城站 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`🪭`,likes:0,commentsCount:0,createdAt:`2026-12-07T10:30:00+08:00`,tags:[`今日問題`,`摺扇`,`布摺扇`,`日間炎熱`,`潮濕`,`康城`],coverEmoji:`🪭`,gradient:`linear-gradient(135deg, #f8fafc, #ecfdf3)`,disclaimer:`非廣告；天氣以香港天文台當日公布為準，只適用於 2026年12月7日。提醒僅供參考，請自行判斷。`},{id:`p121`,title:`今日問題｜星期五大致多雲，稍後有一兩陣微雨，偏東風清勁——返工行康城站／商場天橋，袋裡有一樣嘢好多人唔記得帶？🌂`,body:`❓今日問題：12月4日（五）天文台話一股清勁至強風程度的偏東氣流正影響廣東沿岸，同時一道雲帶覆蓋該區。本港地區今日天氣預測：大致多雲，稍後有一兩陣微雨。吹和緩至清勁偏東風，離岸及高地間中吹強風。朝早返工行去康城站／商場天橋一陣，袋裡有一樣嘢好多人唔記得帶，你估係咩？

✅ 答案：袖珍摺遮／可摺雨傘（袋得落；今日大致多雲，稍後有一兩陣微雨，顯著降雨概率雖低，行康城站／商場天橋無篷位仍可能捱一場微雨；開遮時偏東風清勁，離岸及高地間中強風，要執穩；唔硬銷品牌）

「只係一兩陣微雨、降雨概率又低，摺遮留喺屋企」最易中伏：今日大致多雲，稍後有一兩陣微雨，吹和緩至清勁偏東風。行康城站／商場天橋一陣先落地，好多人只記電話，袖珍摺遮反而留喺屋企。

點解今日特別要講？（根據今日天文台公開資料，只適用於 12月4日）
1️⃣ 今日大致多雲；稍後有一兩陣微雨；吹和緩至清勁偏東風，離岸及高地間中吹強風；顯著降雨概率低
2️⃣ 東風 4 至 5 級，離岸間中 6 級，高地達 7 級；氣溫約 23–25°C；相對濕度約 65–90%
3️⃣ 早上將軍澳約 23°C；天文台約 24°C、相對濕度約 78%；京士柏 UV 過去一小時約 0.6（低）（約 10:02）
4️⃣ 現時並無特別天氣警告生效；展望明日初時有一兩陣雨，下午短暫時間有陽光；下週初天氣潮濕，日間炎熱；下週中後期漸轉吹清勁東北風，氣溫逐步下降

🌂 康城小貼士（生活經驗分享）
• 袋裡放把袖珍摺遮：今日稍後有一兩陣微雨，行天橋／無篷位先用得着；入商場再收起
• 降雨概率雖低，唔好當 12 月多雲就一定唔使帶遮
• 偏東風清勁，離岸及高地間中強風：開遮要執穩，大風位可轉有篷走廊
• 明日初時仍有一兩陣雨，下午短暫時間有陽光，出行可以再睇天氣加減
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日出門有冇帶袖珍摺遮／可摺雨傘？留言：A 成日帶／B 落地先知用／C 留喺屋企先醒 🙋

想知商戶試投／露出位（自助）：
https://hujhkukkyjkuy.github.io/lohas-life-forum/#/rates

#今日問題 #袖珍摺遮 #可摺雨傘 #微雨 #多雲 #偏東風 #康城站 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`🌂`,likes:0,commentsCount:0,createdAt:`2026-12-04T10:30:00+08:00`,tags:[`今日問題`,`袖珍摺遮`,`可摺雨傘`,`微雨`,`多雲`,`康城`],coverEmoji:`🌂`,gradient:`linear-gradient(135deg, #f8fafc, #ecfdf3)`,disclaimer:`非廣告；天氣以香港天文台當日公布為準，只適用於 2026年12月4日。提醒僅供參考，請自行判斷。`},{id:`p120`,title:`今日問題｜星期四天晴，日間炎熱——返工行康城站／商場天橋，袋裡有一樣嘢好多人唔記得帶？🧊`,body:`❓今日問題：12月3日（四）天文台話廣東沿岸風勢微弱，天色大致良好。本港地區今日天氣預測：天晴。日間炎熱。今晚漸轉多雲。吹微風。朝早返工行去康城站／商場天橋一陣，袋裡有一樣嘢好多人唔記得帶，你估係咩？

✅ 答案：涼感巾／冰涼毛巾（袋得落；今日天晴、日間炎熱，日間最高約 28°C，將軍澳朝早已約 28°C，再加微風，行康城站／商場天橋一陣容易覺得焗；唔硬銷品牌）

「已經 12 月，涼感巾留喺屋企」最易中伏：今日天晴，日間炎熱，今晚漸轉多雲，吹微風。行康城站／商場天橋一陣，天氣一熱先覺焗，好多人只記電話，涼感巾反而留喺屋企。

點解今日特別要講？（根據今日天文台公開資料，只適用於 12月3日）
1️⃣ 今日天晴；日間炎熱；今晚漸轉多雲；吹微風；顯著降雨概率低
2️⃣ 微風 2 級；氣溫約 23–28°C；相對濕度約 55–90%
3️⃣ 早上將軍澳約 28°C；天文台約 26°C、相對濕度約 67%；京士柏 UV 過去一小時約 2（低）（約 10:02）
4️⃣ 現時並無特別天氣警告生效；展望明日風勢較大；星期六有一兩陣雨；隨後一兩日天氣潮濕，日間炎熱

🧊 康城小貼士（生活經驗分享）
• 袋裡放條涼感巾：今日天晴、日間炎熱，將軍澳朝早已約28度，行天橋一陣先用得着；入商場可收起
• 今日氣溫約 23–28 度，日間最高約 28 度，唔好當 12 月就一定唔使降溫
• 明日風勢較大；星期六有一兩陣雨，出行可以再睇天氣加減
• 隨後一兩日天氣潮濕，日間炎熱
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日出門有冇帶涼感巾？留言：A 成日帶／B 出街先想起／C 留喺屋企先醒 🙋

想知商戶試投／露出位（自助）：
https://hujhkukkyjkuy.github.io/lohas-life-forum/#/rates

#今日問題 #涼感巾 #冰涼毛巾 #日間炎熱 #天晴 #康城站 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`🧊`,likes:0,commentsCount:0,createdAt:`2026-12-03T10:30:00+08:00`,tags:[`今日問題`,`涼感巾`,`冰涼毛巾`,`日間炎熱`,`康城`],coverEmoji:`🧊`,gradient:`linear-gradient(135deg, #f8fafc, #ecfdf3)`,disclaimer:`非廣告；天氣以香港天文台當日公布為準，只適用於 2026年12月3日。提醒僅供參考，請自行判斷。`},{id:`p119`,title:`今日問題｜星期三部分時間有陽光，日間溫暖——返工行康城站／商場天橋，袋裡有一樣嘢好多人唔記得帶？💧`,body:`❓今日問題：12月2日（三）天文台話受副熱帶高壓脊影響，廣東地區天色大致良好。本港地區今日天氣預測：部分時間有陽光。日間溫暖。吹輕微至和緩偏東風。朝早返工行去康城站／商場天橋一陣，袋裡有一樣嘢好多人唔記得帶，你估係咩？

✅ 答案：輕便水樽／隨身水樽（袋得落；今日日間溫暖，部分時間有陽光，將軍澳朝早已約 26°C，行康城站／商場天橋一陣容易口渴；唔硬銷品牌）

「已經 12 月，水樽留喺屋企」最易中伏：今日部分時間有陽光，日間溫暖，吹輕微至和緩偏東風。行康城站／商場天橋一陣，天氣一暖先覺口渴，好多人只記電話，輕便水樽反而留喺屋企。

點解今日特別要講？（根據今日天文台公開資料，只適用於 12月2日）
1️⃣ 今日部分時間有陽光；日間溫暖；吹輕微至和緩偏東風；顯著降雨概率低
2️⃣ 東風 2 至 3 級；氣溫約 22–26°C；相對濕度約 65–90%
3️⃣ 早上將軍澳約 26°C；天文台約 24°C、相對濕度約 74%；京士柏 UV 過去一小時約 2（低）（約 10:02）
4️⃣ 現時並無特別天氣警告生效；展望明日大致天晴，日間炎熱；星期五風勢較大；星期六有一兩陣雨；隨後一兩日天氣潮濕，日間相當溫暖

💧 康城小貼士（生活經驗分享）
• 袋裡放支輕便水樽：今日日間溫暖，將軍澳朝早已約26度，行天橋一陣先用得着；入商場可繼續飲
• 今日部分時間有陽光，氣溫約 22–26 度，唔好當 12 月就一定唔使帶水
• 明日大致天晴，日間炎熱，出水可以再提早準備
• 星期五風勢較大；星期六有一兩陣雨，出行可以再睇天氣加減
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日出門有冇帶水樽？留言：A 成日帶／B 口渴先知搵／C 留喺屋企先醒 🙋

想知商戶試投／露出位（自助）：
https://hujhkukkyjkuy.github.io/lohas-life-forum/#/rates

#今日問題 #輕便水樽 #隨身水樽 #日間溫暖 #部分時間有陽光 #康城站 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`💧`,likes:0,commentsCount:0,createdAt:`2026-12-02T10:30:00+08:00`,tags:[`今日問題`,`輕便水樽`,`日間溫暖`,`陽光`,`康城`],coverEmoji:`💧`,gradient:`linear-gradient(135deg, #f8fafc, #ecfdf3)`,disclaimer:`非廣告；天氣以香港天文台當日公布為準，只適用於 2026年12月2日。提醒僅供參考，請自行判斷。`},{id:`p118`,title:`今日問題｜星期二大致天晴，吹和緩偏東風——返工行康城站／商場天橋，袋裡有一樣嘢好多人唔記得帶？👒`,body:`❓今日問題：12月1日（二）天文台話高空反氣旋正影響廣東沿岸，該區天色大致良好。本港地區今日天氣預測：大致天晴。吹和緩偏東風。朝早返工行去康城站／商場天橋一陣，袋裡有一樣嘢好多人唔記得帶，你估係咩？

✅ 答案：摺疊遮陽帽／太陽帽（袋得落；今日大致天晴，日間約 22–26°C，行康城站／商場天橋日照會明顯；唔硬銷品牌）

「已經 12 月，遮陽帽留喺屋企」最易中伏：今日大致天晴，吹和緩偏東風。行康城站／商場天橋一陣，日光一到先覺晒，好多人只記電話，摺疊遮陽帽反而留喺屋企。

點解今日特別要講？（根據今日天文台公開資料，只適用於 12月1日）
1️⃣ 今日大致天晴；吹和緩偏東風；顯著降雨概率低
2️⃣ 東風 4 級；氣溫約 22–26°C；相對濕度約 60–85%
3️⃣ 早上將軍澳約 24°C；天文台約 23°C、相對濕度約 75%；京士柏 UV 過去一小時約 2（低）（約 10:02）
4️⃣ 現時並無特別天氣警告生效；展望未來一兩日日間大致天晴，部分地區炎熱；星期五風勢較大；星期六大致多雲，早晚較為潮濕

👒 康城小貼士（生活經驗分享）
• 袋裡放頂摺疊遮陽帽：今日大致天晴，行天橋同海旁方向日照會明顯啲；入商場可收起
• 今日氣溫約 22–26 度，唔好當 12 月就一定唔使遮陽
• 未來一兩日日間仍然大致天晴，部分地區炎熱
• 星期五風勢較大；星期六大致多雲，早晚較為潮濕，出行可以再睇天氣加減
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日出門有冇帶遮陽帽？留言：A 成日帶／B 出街先想起／C 留喺屋企先醒 🙋

想知商戶試投／露出位（自助）：
https://hujhkukkyjkuy.github.io/lohas-life-forum/#/rates

#今日問題 #摺疊遮陽帽 #太陽帽 #天晴 #和緩偏東風 #康城站 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`👒`,likes:0,commentsCount:0,createdAt:`2026-12-01T10:30:00+08:00`,tags:[`今日問題`,`摺疊遮陽帽`,`太陽帽`,`天晴`,`康城`],coverEmoji:`👒`,gradient:`linear-gradient(135deg, #f8fafc, #ecfdf3)`,disclaimer:`非廣告；天氣以香港天文台當日公布為準，只適用於 2026年12月1日。提醒僅供參考，請自行判斷。`},{id:`p117`,title:`今日問題｜星期一大致天晴，吹和緩東風——返工行康城站／商場天橋，袋裡有一樣嘢好多人唔記得帶？🧥`,body:`❓今日問題：11月30日（一）天文台話東北季候風正為華南帶來大致晴朗的天氣。本港地區今日天氣預測：大致天晴。今晚部分時間多雲。吹和緩東風。朝早返工行去康城站／商場天橋一陣，袋裡有一樣嘢好多人唔記得帶，你估係咩？

✅ 答案：薄風褸／輕便外套（袋得落；今日吹和緩東風 4 級，行康城站／商場天橋一陣風感會明顯啲；日間約 21–24°C 唔算凍，入商場可收起；唔硬銷品牌）

「今日大致天晴、約21至24度，以為唔使帶外套，薄風褸留喺屋企」最易中伏：今日大致天晴，今晚部分時間多雲，吹和緩東風。行康城站／商場天橋一陣，東風一到先覺涼，好多人只記電話，薄風褸反而留喺屋企。

點解今日特別要講？（根據今日天文台公開資料，只適用於 11月30日）
1️⃣ 今日大致天晴；今晚部分時間多雲；吹和緩東風；顯著降雨概率低
2️⃣ 東風 4 級；氣溫約 21–24°C；相對濕度約 60–85%
3️⃣ 早上將軍澳約 23°C；天文台約 23°C、相對濕度約 66%；京士柏 UV 過去一小時約 2（低）（約 10:02）
4️⃣ 現時並無特別天氣警告生效；展望明日大致天晴；本週中後期日間相當溫暖，接近週末較為潮濕

🧥 康城小貼士（生活經驗分享）
• 袋裡放件薄風褸：今日吹和緩東風 4 級，行天橋同海旁方向風感會大啲；入商場可收起
• 今日大致天晴、氣溫約 21–24 度，唔使再着厚外套
• 今晚部分時間多雲；明日仍然大致天晴
• 本週中後期日間相當溫暖，接近週末較為潮濕，出行可以再睇天氣加減衣
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日出門有冇帶薄風褸？留言：A 成日帶／B 起風先知着／C 留喺屋企先醒 🙋

想知商戶試投／露出位（自助）：
https://hujhkukkyjkuy.github.io/lohas-life-forum/#/rates

#今日問題 #薄風褸 #輕便外套 #和緩東風 #天晴 #康城站 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`🧥`,likes:0,commentsCount:0,createdAt:`2026-11-30T10:30:00+08:00`,tags:[`今日問題`,`薄風褸`,`輕便外套`,`和緩東風`,`康城`],coverEmoji:`🧥`,gradient:`linear-gradient(135deg, #f8fafc, #ecfdf3)`,disclaimer:`非廣告；天氣以香港天文台當日公布為準，只適用於 2026年11月30日。提醒僅供參考，請自行判斷。`},{id:`p116`,title:`今日問題｜星期五大致天晴，吹微風，氣溫回升——返工行康城站／商場天橋，袋裡有一樣嘢好多人唔記得帶？🕶️`,body:`❓今日問題：11月27日（五）天文台話廣東沿岸風勢微弱，天色大致良好，氣溫回升。本港地區今日天氣預測：大致天晴。吹微風。朝早返工行去康城站／商場天橋一陣，袋裡有一樣嘢好多人唔記得帶，你估係咩？

✅ 答案：太陽眼鏡／墨鏡（細副放袋得；呢排密雲之後今日大致天晴，行天橋同商場玻璃反光最易刺眼；唔硬銷品牌）

「呢個星期都係多雲微雨，太陽鏡留喺屋企」最易中伏：今日大致天晴，吹微風，氣溫回升。行康城站／商場天橋一陣，日光同玻璃反光一到，好多人只記電話，太陽鏡反而留喺屋企。

點解今日特別要講？（根據今日天文台公開資料，只適用於 11月27日）
1️⃣ 今日大致天晴；吹微風；顯著降雨概率低
2️⃣ 微風 2 級；氣溫約 20–25°C；相對濕度約 60–85%
3️⃣ 早上將軍澳約 25°C；天文台約 23°C、相對濕度約 70%；京士柏 UV 過去一小時約 2（低）（約 10:02）
4️⃣ 現時並無特別天氣警告生效；展望週末期間至下週初大致天晴；星期六非常乾燥；星期日風勢頗大

🕶️ 康城小貼士（生活經驗分享）
• 袋裡放副細太陽眼鏡：呢排密雲，今日突然天晴行天橋同商場玻璃反光先用得着；入商場陰位可除
• 今日吹微風、天氣回暖，將軍澳朝早已約25度，出行唔使再作防風防寒，厚外套可留喺屋企或入袋
• 星期六非常乾燥，可再準備潤唇／護手
• 星期日風勢頗大，海旁短行或要再加件薄外套
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日出門有冇帶太陽眼鏡？留言：A 成日帶／B 刺眼先知戴／C 留喺屋企先醒 🙋

想知商戶試投／露出位（自助）：
https://hujhkukkyjkuy.github.io/lohas-life-forum/#/rates

#今日問題 #太陽眼鏡 #墨鏡 #天晴 #微風 #康城站 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`🕶️`,likes:0,commentsCount:0,createdAt:`2026-11-27T10:30:00+08:00`,tags:[`今日問題`,`太陽眼鏡`,`墨鏡`,`天晴`,`康城`],coverEmoji:`🕶️`,gradient:`linear-gradient(135deg, #f8fafc, #ecfdf3)`,disclaimer:`非廣告；天氣以香港天文台當日公布為準，只適用於 2026年11月27日。提醒僅供參考，請自行判斷。`},{id:`p115`,title:`今日問題｜星期四大致多雲，早上清涼，日間部分時間天色明朗，稍後有一兩陣微雨——返工行康城站／商場天橋，袋裡有一樣嘢好多人唔記得帶？☕`,body:`❓今日問題：11月26日（四）天文台話一股東北季候風正影響廣東沿岸。同時，一道雲帶亦覆蓋該區。本港地區今日天氣預測：大致多雲，日間部分時間天色明朗。稍後有一兩陣微雨。吹輕微至和緩北至東北風。朝早返工行去康城站／商場天橋一陣，袋裡有一樣嘢好多人唔記得帶，你估係咩？

✅ 答案：細保溫杯／燜燒杯（袋得落；早上清涼約17度，行天橋想飲口暖嘢；日間回暖至約21度、部分時間天色明朗，入商場可收起；唔硬銷品牌）

「日間最高約21度、部分時間天色明朗、以為唔使帶暖飲，保溫杯留喺屋企」最易中伏：今日大致多雲，早上清涼，日間部分時間天色明朗，稍後有一兩陣微雨，吹輕微至和緩北至東北風。行康城站／商場天橋一陣，早上清涼先想飲口暖嘢，好多人只記電話，保溫杯反而留喺屋企。

點解今日特別要講？（根據今日天文台公開資料，只適用於 11月26日）
1️⃣ 今日大致多雲，早上清涼，日間部分時間天色明朗；稍後有一兩陣微雨；顯著降雨概率低
2️⃣ 北至東北風 2 至 3 級；氣溫約 17–21°C；相對濕度約 60–85%
3️⃣ 早上將軍澳約 19°C；天文台約 19°C、相對濕度約 75%；京士柏 UV 過去一小時約 2（低）（約 10:02）
4️⃣ 現時並無特別天氣警告生效；展望未來一兩日漸轉天晴，日間氣溫回升，內陸地區日夜溫差頗大，星期六非常乾燥，星期日風勢頗大

☕ 康城小貼士（生活經驗分享）
• 袋裡放支細保溫杯：今朝行天橋仍然清涼約17度，想飲口暖嘢先用得着；日間回暖至約21度、部分時間天色明朗，入商場可收起
• 今日稍後有一兩陣微雨、顯著降雨概率低：細摺遮可備
• 風勢只係輕微至和緩，唔使特別防風，但早晚仍然清涼
• 未來一兩日漸轉天晴、日間氣溫回升；星期六非常乾燥，可再準備潤唇／護手
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日出門有冇帶保溫杯？留言：A 成日帶／B 凍親先知想飲／C 留喺屋企先醒 🙋

想知商戶試投／露出位（自助）：
https://hujhkukkyjkuy.github.io/lohas-life-forum/#/rates

#今日問題 #保溫杯 #早上清涼 #微雨 #康城站 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`☕`,likes:0,commentsCount:0,createdAt:`2026-11-26T10:30:00+08:00`,tags:[`今日問題`,`保溫杯`,`早上清涼`,`微雨`,`康城`],coverEmoji:`☕`,gradient:`linear-gradient(135deg, #f8fafc, #ecfdf3)`,disclaimer:`非廣告；天氣以香港天文台當日公布為準，只適用於 2026年11月26日。提醒僅供參考，請自行判斷。`},{id:`p114`,title:`今日問題｜星期三大致多雲有一兩陣微雨，今晚清涼——返工行康城站／商場天橋，袋裡有一樣嘢好多人唔記得帶？🧣`,body:`❓今日問題：11月25日（三）天文台話一股東北季候風正影響廣東沿岸。同時，一道廣闊雲帶覆蓋該區。本港地區今日天氣預測：大致多雲，有一兩陣微雨。今晚清涼。吹和緩至清勁北至東北風，初時高地間中吹強風。朝早返工行去康城站／商場天橋一陣，袋裡有一樣嘢好多人唔記得帶，你估係咩？

✅ 答案：薄圍巾／頸巾（袋得落；今晚清涼約17度加北至東北風，行天橋頸易凍；入商場可除；唔硬銷品牌）

「今朝將軍澳約19度、日間最高約21度唔算太凍、圍巾留喺屋企」最易中伏：今日大致多雲，有一兩陣微雨，今晚清涼，吹和緩至清勁北至東北風，初時高地間中吹強風。行康城站／商場天橋一陣，風一到頸先凍，好多人只記電話，圍巾反而留喺屋企。

點解今日特別要講？（根據今日天文台公開資料，只適用於 11月25日）
1️⃣ 今日大致多雲，有一兩陣微雨；今晚清涼；顯著降雨概率低
2️⃣ 北至東北風 4 至 5 級，初時高地間中 6 級；氣溫約 17–21°C；相對濕度約 55–85%
3️⃣ 早上將軍澳約 19°C；天文台約 19°C、相對濕度約 59%；京士柏 UV 過去一小時約 2（低）（約 10:02）
4️⃣ 現時並無特別天氣警告生效；天文台特別天氣提示：受天文大潮及東北季候風的共同影響，預料本港今晚沿岸水位較正常稍高，部分低窪地區可能出現輕微水浸；展望明早仍然清涼，隨後一兩日漸轉天晴乾燥，氣溫回升，內陸地區日夜溫差頗大

🧣 康城小貼士（生活經驗分享）
• 袋裡放條薄圍巾／頸巾：今朝約19度或未必即圍，放工今晚清涼約17度加北至東北風行天橋先至用得着，入商場可除
• 今日有一兩陣微雨、顯著降雨概率低：細摺遮可備
• 今晚沿岸水位較正常稍高，海旁／低窪位或有輕微水浸，行海旁要留意
• 明早仍然清涼；隨後一兩日漸轉天晴乾燥，氣溫回升
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日出門有冇帶圍巾？留言：A 成日帶／B 凍頸先知圍／C 留喺屋企先醒 🙋

想知商戶試投／露出位（自助）：
https://hujhkukkyjkuy.github.io/lohas-life-forum/#/rates

#今日問題 #圍巾 #頸巾 #清涼 #北至東北風 #康城站 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`🧣`,likes:0,commentsCount:0,createdAt:`2026-11-25T10:30:00+08:00`,tags:[`今日問題`,`圍巾`,`頸巾`,`清涼`,`北至東北風`,`康城`],coverEmoji:`🧣`,gradient:`linear-gradient(135deg, #f8fafc, #ecfdf3)`,disclaimer:`非廣告；天氣以香港天文台當日公布為準，只適用於 2026年11月25日。提醒僅供參考，請自行判斷。`},{id:`p113`,title:`今日問題｜星期二大致多雲有一兩陣雨，天氣稍涼，偏北風離岸及高地吹強風，強烈季候風信號生效——返工行康城站／商場天橋，袋裡有一樣嘢好多人唔記得帶？♨️`,body:`❓今日問題：11月24日（二）天文台話與冷鋒相關的強烈東北季候風正影響廣東沿岸。本港今早多處地區氣溫較昨日低三至四度。本港地區今日天氣預報：大致多雲，有一兩陣雨。天氣稍涼，今晚市區氣溫下降至最低約19度，新界再低兩三度。吹和緩至清勁偏北風，離岸及高地吹強風。朝早返工行去康城站／商場天橋一陣，袋裡有一樣嘢好多人唔記得帶，你估係咩？

✅ 答案：暖包／即棄暖暖包（袋得落；今朝約20度唔算太凍，但偏北風清勁至強風，今晚市區約19度、新界再低兩三度，行天橋手先凍；唔硬銷品牌）

「今朝大約廿一度、以為不過稍涼、暖包留喺屋企」最易中伏：今日大致多雲，有一兩陣雨，天氣稍涼，吹和緩至清勁偏北風，離岸及高地吹強風，強烈季候風信號生效。今早已經較昨日低三至四度。行康城站／商場天橋一陣，風寒一到，好多人只記電話，暖包反而留喺屋企。

點解今日特別要講？（根據今日天文台公開資料，只適用於 11月24日）
1️⃣ 今日大致多雲，有一兩陣雨，天氣稍涼；今晚市區氣溫下降至最低約19度，新界再低兩三度；顯著降雨概率低
2️⃣ 北風 4 至 5 級，離岸及高地 6 級；氣溫約 19–23°C；相對濕度約 70–95%
3️⃣ 早上將軍澳約 20°C；天文台約 21°C、相對濕度約 80%；京士柏 UV 過去一小時約 2（低）（約 10:02）
4️⃣ 強烈季候風信號現正生效（今早約 8:50 發出）；天文台提醒預料本港吹偏北強風，平均風速每小時超過四十公里，陣風間中達烈風程度；當風位採取預防措施，花盆及可能被風吹倒的物件應搬入室內；水上活動／海上工作需特別小心，離岸海域風浪尤其大；展望未來一兩日早晚清涼，市區最低氣溫在16度左右，新界再低兩三度

♨️ 康城小貼士（生活經驗分享）
• 袋裡放兩塊暖包：今朝將軍澳約20度或未必即用，放工偏北風清勁至強風、今晚市區約19度（新界再低）行天橋先至用得着，入商場可收起
• 今日有一兩陣雨、顯著降雨概率低：細摺遮可備，但離岸及高地吹強風，開遮要小心，唔好硬開長遮
• 當風位花盆同易被風吹倒嘅物件應搬入室內；晾緊嘅衫都要提前收
• 未來一兩日早晚清涼，市區最低約16度，新界再低兩三度，出街可再準備多件薄外套
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日出門有冇帶暖包？留言：A 成日帶／B 凍到先知用／C 留喺屋企先醒 🙋

想知商戶試投／露出位（自助）：
https://hujhkukkyjkuy.github.io/lohas-life-forum/#/rates

#今日問題 #暖包 #轉涼 #偏北風 #強烈季候風 #康城站 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`♨️`,likes:0,commentsCount:0,createdAt:`2026-11-24T10:30:00+08:00`,tags:[`今日問題`,`暖包`,`轉涼`,`偏北風`,`強烈季候風`,`康城`],coverEmoji:`♨️`,gradient:`linear-gradient(135deg, #f8fafc, #ecfdf3)`,disclaimer:`非廣告；天氣以香港天文台當日公布為準，只適用於 2026年11月24日。提醒僅供參考，請自行判斷。`},{id:`p112`,title:`今日問題｜星期一大致多雲，部分時間天色明朗，稍後有一兩陣雨，偏東強風，強烈季候風信號生效——返工行康城站／商場天橋，袋裡有一樣嘢好多人唔記得帶？🎀`,body:`❓今日問題：11月23日（一）天文台話一股清勁至強風程度的偏東氣流正影響廣東沿岸。同時，一道廣闊雲帶覆蓋華南。本港地區今日天氣預報：大致多雲，部分時間天色明朗，稍後有一兩陣雨。吹和緩至清勁東風，初時離岸及高地吹強風，風勢有時疾勁。朝早返工行去康城站／商場天橋一陣，袋裡有一樣嘢好多人唔記得帶，你估係咩？

✅ 答案：髮圈／抓夾（袋得落；今日氣溫大約 21–24 度唔算凍，但偏東強風加陣風間中達烈風，行天橋頭髮易吹到面；唔硬銷品牌）

「今朝大約廿二度、冷帽手套都唔使帶、髮圈留喺屋企」最易中伏：今日大致多雲，部分時間天色明朗，稍後有一兩陣雨，吹和緩至清勁東風，初時離岸及高地吹強風，風勢有時疾勁，強烈季候風信號生效。行康城站／商場天橋一陣，風一到頭髮吹到眼，好多人只記電話，髮圈或抓夾反而留喺屋企。

點解今日特別要講？（根據今日天文台公開資料，只適用於 11月23日）
1️⃣ 今日大致多雲，部分時間天色明朗，稍後有一兩陣雨；顯著降雨概率低
2️⃣ 東風 4 至 5 級，初時離岸及高地 6 級，風勢有時疾勁；氣溫約 21–24°C；相對濕度約 75–90%
3️⃣ 早上將軍澳約 22°C；天文台約 22°C、相對濕度約 82%；京士柏 UV 過去一小時約 1（低）（約 10:02）
4️⃣ 強烈季候風信號現正生效（今早約 9:15 發出）；天文台提醒預料本港吹偏東強風，平均風速每小時超過四十公里，陣風間中達烈風程度；當風位採取預防措施，花盆及可能被風吹倒的物件應搬入室內；水上活動／海上工作需特別小心；展望明日轉吹偏北風，天氣轉涼，初時雨勢較為頻密

🎀 康城小貼士（生活經驗分享）
• 袋裡放個髮圈或抓夾：今日唔算凍，但偏東風清勁至強風，行天橋頭髮易吹到面，入商場都用得着
• 今日稍後有一兩陣雨、顯著降雨概率低：細摺遮可備，但風勢有時疾勁，開遮要小心，唔好硬開長遮
• 當風位花盆同易被風吹倒嘅物件應搬入室內；晾緊嘅衫都要提前收
• 明日轉吹偏北風、天氣轉涼，初時雨勢較為頻密，出街可再準備多件薄外套
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日出門有冇帶髮圈或抓夾？留言：A 成日帶／B 風吹到先知／C 留喺屋企先醒 🙋

想知商戶試投／露出位（自助）：
https://hujhkukkyjkuy.github.io/lohas-life-forum/#/rates

#今日問題 #髮圈 #抓夾 #偏東風 #強烈季候風 #康城站 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`🎀`,likes:0,commentsCount:0,createdAt:`2026-11-23T10:30:00+08:00`,tags:[`今日問題`,`髮圈`,`抓夾`,`偏東風`,`強烈季候風`,`康城`],coverEmoji:`🎀`,gradient:`linear-gradient(135deg, #f8fafc, #ecfdf3)`,disclaimer:`非廣告；天氣以香港天文台當日公布為準，只適用於 2026年11月23日。提醒僅供參考，請自行判斷。`},{id:`p111`,title:`今日問題｜星期五密雲有幾陣雨，日間市區氣溫下降至約13度，多處地區及高地寒冷——返工行康城站／商場天橋，袋裡有一樣嘢好多人唔記得帶？🧤`,body:`❓今日問題：11月20日（五）天文台話一股強烈東北季候風及一道雲雨帶正影響廣東沿岸。本港方面，截至上午九時三十分，天文台錄得最低氣溫14.6度，是入秋以來的最低紀錄。本港地區今日天氣預報：密雲，有幾陣雨。日間市區氣溫繼續下降至約13度，多處地區及高地寒冷。吹清勁北至東北風，離岸及高地吹強風。朝早返工行去康城站／商場天橋一陣，袋裡有一樣嘢好多人唔記得帶，你估係咩？

✅ 答案：手套／針織手套（袋得落；日間市區約13度加清勁北至東北風，行天橋手先凍；入商場可除；唔硬銷品牌）

「已經着咗褸、冷帽都帶咗，當手唔使再包、手套留喺屋企」最易中伏：今日密雲有幾陣雨，日間市區繼續下降至約13度，多處地區及高地寒冷，再加清勁北至東北風，離岸及高地吹強風，強烈季候風信號生效。行康城站／商場天橋一陣，風寒一到，好多人只記電話，手套反而留喺屋企。

點解今日特別要講？（根據今日天文台公開資料，只適用於 11月20日）
1️⃣ 今日密雲，有幾陣雨；日間市區氣溫繼續下降至約13度，多處地區及高地寒冷；顯著降雨概率低
2️⃣ 北至東北風 5 級，離岸及高地 6 級；氣溫約 13–20°C；相對濕度約 45–95%
3️⃣ 早上將軍澳約 13°C；天文台約 14°C、相對濕度約 79%；京士柏 UV 過去一小時約 0.5（低）（約 10:00）；截至上午九時三十分天文台最低氣溫 14.6 度，是入秋以來的最低紀錄
4️⃣ 強烈季候風信號現正生效（今早約 4:45 發出）；天文台特別天氣提示亦提醒顯著轉涼、注意保暖，並關顧長者及慢性病患者；展望明日漸轉天晴，但早上仍然相當清涼

🧤 康城小貼士（生活經驗分享）
• 袋裡放對手套／針織手套：今朝將軍澳已經約13度，日間市區或再降至約13度，加清勁北至東北風同風寒，行天橋手先凍，入商場可除
• 今日有幾陣雨、顯著降雨概率低：細摺遮可備，但今日主打係擋風保暖，尤其對手同頸
• 當風位花盆同易被風吹倒嘅物件應搬入室內；長者同慢性病患者要特別留意保暖
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日出門有冇帶手套？留言：A 成日帶／B 凍到先知戴／C 留喺屋企先醒 🙋

想知商戶試投／露出位（自助）：
https://hujhkukkyjkuy.github.io/lohas-life-forum/#/rates

#今日問題 #手套 #針織手套 #轉涼 #強烈季候風 #康城站 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`🧤`,likes:0,commentsCount:0,createdAt:`2026-11-20T10:30:00+08:00`,tags:[`今日問題`,`手套`,`針織手套`,`轉涼`,`強烈季候風`,`康城`],coverEmoji:`🧤`,gradient:`linear-gradient(135deg, #f8fafc, #ecfdf3)`,disclaimer:`非廣告；天氣以香港天文台當日公布為準，只適用於 2026年11月20日。提醒僅供參考，請自行判斷。`},{id:`p110`,title:`今日問題｜星期四多雲有一兩陣微雨，晚上顯著轉涼市區約18度，北風清勁——返工行康城站／商場天橋，袋裡有一樣嘢好多人唔記得帶？🧢`,body:`❓今日問題：11月19日（四）天文台話一股強烈東北季候風正影響廣東沿岸。同時，一道雲帶覆蓋華南。本港方面，今早多處地區氣溫較昨日低四至六度左右。本港地區今日天氣預報：多雲，有一兩陣微雨。晚上天氣顯著轉涼，市區氣溫下降至午夜最低約18度，新界再低兩三度。吹和緩至清勁偏北風，離岸及高地間中吹強風。朝早返工行去康城站／商場天橋一陣，袋裡有一樣嘢好多人唔記得帶，你估係咩？

✅ 答案：冷帽／針織帽（袋得落；北風清勁加晚上轉涼先至用得着；入商場可除；唔硬銷品牌）

「尋日日間仲有27度、今朝仲覺得未至於要戴帽、冷帽留喺屋企」最易中伏：今早已經較昨日低四至六度，晚上天氣顯著轉涼，市區降至約18度，新界再低兩三度，再加和緩至清勁偏北風。行康城站／商場天橋返屋企一陣，好多人只記電話，冷帽反而留喺屋企。

點解今日特別要講？（根據今日天文台公開資料，只適用於 11月19日）
1️⃣ 今日多雲，有一兩陣微雨；晚上天氣顯著轉涼；顯著降雨概率低
2️⃣ 北風 4 至 5 級，離岸及高地間中 6 級；氣溫約 18–22°C；相對濕度約 60–90%
3️⃣ 早上將軍澳約 19°C；天文台約 20°C、相對濕度約 67%；京士柏 UV 過去一小時約 0.6（低）（約 10:00）
4️⃣ 現時並無特別天氣警告生效；展望明日有幾陣雨，氣溫進一步下降至市區最低約15度，新界再低兩三度

🧢 康城小貼士（生活經驗分享）
• 袋裡放頂冷帽／針織帽：今朝約19度或未必即戴，放工北風清勁、市區降至約18度（新界再低）行天橋先至用得着，入商場可除
• 今日有一兩陣微雨、顯著降雨概率低：細摺遮可備，但今日主打係轉涼擋風
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日出門有冇帶冷帽？留言：A 成日帶／B 轉涼先知戴／C 留喺屋企先醒 🙋

想知商戶試投／露出位（自助）：
https://hujhkukkyjkuy.github.io/lohas-life-forum/#/rates

#今日問題 #冷帽 #針織帽 #轉涼 #北風 #康城站 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`🧢`,likes:0,commentsCount:0,createdAt:`2026-11-19T10:30:00+08:00`,tags:[`今日問題`,`冷帽`,`針織帽`,`轉涼`,`北風`,`康城`],coverEmoji:`🧢`,gradient:`linear-gradient(135deg, #f8fafc, #ecfdf3)`,disclaimer:`非廣告；天氣以香港天文台當日公布為準，只適用於 2026年11月19日。提醒僅供參考，請自行判斷。`},{id:`p109`,title:`今日問題｜星期三部分時間有陽光，午後轉雨北風增強，晚上市區約21度——返工行康城站／商場天橋，袋裡有一樣嘢好多人唔記得帶？🧶`,body:`❓今日問題：11月18日（三）天文台話位於廣東內陸的一道冷鋒及其相關的雲帶正逐漸向南移動，預料該冷鋒會在今日稍後橫過沿岸地區。本港地區今日天氣預測：部分時間有陽光。初時吹微風，下午雲量增多及有一兩陣雨，北風逐漸增強。晚上市區氣溫下降至最低約21度，新界再低兩三度。朝早返工行去康城站／商場天橋一陣，袋裡有一樣嘢好多人唔記得帶，你估係咩？

✅ 答案：薄冷衫／輕便外套（朝早有陽光約27度唔覺冷，放工北風轉強、氣溫下降先至用得着；入商場可除；唔硬銷品牌）

「朝早仲有陽光、日間約27度就當秋天仲暖、冷衫留喺屋企」最易中伏：冷鋒今日稍後到，下午雲量增多及有一兩陣雨，北風逐漸增強，晚上市區降至約21度，新界再低兩三度。行康城站／商場天橋返屋企一陣，好多人只記電話，薄冷衫反而留喺屋企。

點解今日特別要講？（根據今日天文台公開資料，只適用於 11月18日）
1️⃣ 今日部分時間有陽光；下午雲量增多及有一兩陣雨；晚上氣溫下降；顯著降雨概率低
2️⃣ 初時微風 2 級，後轉北風 4 至 5 級，離岸及高地間中 6 級；氣溫約 21–27°C；相對濕度約 65–95%
3️⃣ 早上將軍澳約 27°C；天文台約 26°C、相對濕度約 77%；京士柏 UV 過去一小時約 3（中等）（約 10:00）
4️⃣ 現時並無特別天氣警告生效；展望未來一兩日大致多雲，天氣顯著轉涼，星期五及星期六市區最低氣溫在15、16度左右

🧶 康城小貼士（生活經驗分享）
• 袋裡或多帶一件薄冷衫／輕便外套：朝早27度唔使着，放工北風轉強同氣溫下降先至用得着，入商場可除
• 下午或有一兩陣雨：細摺遮可備，但今日主打係轉涼加衫
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日出門有冇帶薄冷衫？留言：A 成日帶／B 轉涼先知着／C 留喺屋企先醒 🙋

想知商戶試投／露出位（自助）：
https://hujhkukkyjkuy.github.io/lohas-life-forum/#/rates

#今日問題 #薄冷衫 #輕便外套 #冷鋒 #轉涼 #康城站 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`🧶`,likes:0,commentsCount:0,createdAt:`2026-11-18T10:20:00+08:00`,tags:[`今日問題`,`薄冷衫`,`輕便外套`,`冷鋒`,`轉涼`,`康城`],coverEmoji:`🧶`,gradient:`linear-gradient(135deg, #f8f5f0, #ecfdf3)`,disclaimer:`非廣告；天氣以香港天文台當日公布為準，只適用於 2026年11月18日。提醒僅供參考，請自行判斷。`},{id:`p108`,title:`今日問題｜星期二部分時間有陽光，日間最高約28度——返工行康城站／商場天橋，袋裡有一樣嘢好多人唔記得帶？💧`,body:`❓今日問題：11月17日（二）天文台話一股偏東氣流正影響廣東沿岸。本港地區今日天氣預測：部分時間有陽光。吹和緩東至東南風，初時離岸風勢間中清勁。11月中旬日間都有約28度，朝早返工行去康城站／商場天橋一陣，袋裡有一樣嘢好多人唔記得帶，你估係咩？

✅ 答案：便攜水樽／水壺（凍水都得；唔硬銷品牌）

「已經11月中，當秋天唔使帶水」最易中伏：今日部分時間有陽光，日間最高約28度。行康城站／商場天橋一陣，好多人只記電話，水樽反而留喺屋企。

點解今日特別要講？（根據今日天文台公開資料，只適用於 11月17日）
1️⃣ 今日部分時間有陽光；氣溫約 24–28°C；顯著降雨概率低
2️⃣ 東至東南風 3 至 4 級，初時離岸間中 5 級；相對濕度約 65–90%
3️⃣ 早上將軍澳約 25°C；天文台約 26°C、相對濕度約 76%；京士柏 UV 過去一小時約 2（低）（約 10:00）
4️⃣ 現時並無特別天氣警告生效；展望明日稍後轉吹偏北風，雲量增多，晚上氣溫下降

💧 康城小貼士（生活經驗分享）
• 袋裡放支便攜水樽：11月都有28度同陽光，行天橋／出閘都記得啜兩口，入商場再收
• 今日顯著降雨概率低、預報冇特別提到落雨，帶水先至用得着
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日出門有冇帶水樽？留言：A 成日帶／B 熱到先知攞／C 留喺屋企先醒 🙋

想知商戶試投／露出位（自助）：
https://hujhkukkyjkuy.github.io/lohas-life-forum/#/rates

#今日問題 #水樽 #水壺 #補水 #康城站 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`💧`,likes:0,commentsCount:0,createdAt:`2026-11-17T10:05:00+08:00`,tags:[`今日問題`,`水樽`,`水壺`,`補水`,`康城`],coverEmoji:`💧`,gradient:`linear-gradient(135deg, #ecfeff, #e0f2fe)`,disclaimer:`非廣告；天氣以香港天文台當日公布為準，只適用於 2026年11月17日。提醒僅供參考，請自行判斷。`},{id:`p107`,title:`今日問題｜星期一大部分時間有陽光，晚上大致多雲有一兩陣微雨——返工行康城站／商場天橋，袋裡有一樣嘢好多人唔記得帶？🌂`,body:`❓今日問題：11月16日（一）天文台話一股偏東氣流正影響廣東沿岸。本港地區今日天氣預測：部分時間有陽光。晚上大致多雲，有一兩陣微雨。吹和緩偏東風，稍後離岸風勢間中清勁。朝早返工行去康城站／商場天橋一陣，袋裡有一樣嘢好多人唔記得帶，你估係咩？

✅ 答案：袖珍摺遮／可摺雨傘（袋口得；朝早睇落有陽光，夜晚先有一兩陣微雨先至用得着；唔硬銷品牌）

「朝早部分時間有陽光就當全日唔會落雨、摺遮留喺屋企」最易中伏：晚上大致多雲，有一兩陣微雨。行康城站／商場天橋返屋企一陣，好多人只記電話，袖珍摺遮反而留喺屋企。

點解今日特別要講？（根據今日天文台公開資料，只適用於 11月16日）
1️⃣ 今日部分時間有陽光；晚上大致多雲，有一兩陣微雨；顯著降雨概率低
2️⃣ 東風 3 至 4 級，稍後離岸間中 5 級；氣溫約 23–27°C；相對濕度約 65–90%
3️⃣ 早上將軍澳約 26°C；天文台約 25°C、相對濕度約 78%；京士柏 UV 過去一小時約 3（中等）（約 10:00）
4️⃣ 現時並無特別天氣警告生效；展望明日短暫時間有陽光。星期三北風增強，稍後氣溫顯著下降

🌂 康城小貼士（生活經驗分享）
• 袋口放把袖珍摺遮：朝早有陽光都唔等於夜晚冇微雨，出閘／天橋突然落幾滴先開，入商場再收
• 今日顯著降雨概率低，只係晚上有一兩陣微雨，細遮已經夠，唔使換雨衣
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日出門有冇帶袖珍摺遮？留言：A 成日帶／B 落雨先知攞／C 留喺屋企先醒 🙋

想知商戶試投／露出位（自助）：
https://hujhkukkyjkuy.github.io/lohas-life-forum/#/rates

#今日問題 #袖珍摺遮 #摺疊雨傘 #微雨 #康城站 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`🌂`,likes:0,commentsCount:0,createdAt:`2026-11-16T09:50:00+08:00`,tags:[`今日問題`,`袖珍摺遮`,`摺疊雨傘`,`微雨`,`康城`],coverEmoji:`🌂`,gradient:`linear-gradient(135deg, #f8fafc, #ecfdf5)`,disclaimer:`非廣告；天氣以香港天文台當日公布為準，只適用於 2026年11月16日。提醒僅供參考，請自行判斷。`},{id:`p106`,title:`今日問題｜星期五大致多雲部分時間有陽光，下午有幾陣驟雨晚上局部狂風雷暴——返工行康城站／商場天橋，袋裡有一樣嘢好多人唔記得帶？🧥`,body:`❓今日問題：11月13日（五）天文台話一股偏東氣流正影響廣東沿岸。此外，與高空擾動相關的驟雨正逐漸影響廣東西部。本港地區今日天氣預測：大致多雲，部分時間有陽光。下午有幾陣驟雨，晚上驟雨逐漸增多，局部地區有狂風雷暴。吹和緩偏東風，離岸風勢清勁，晚上高地間中吹強風。朝早返工行去康城站／商場天橋一陣，袋裡有一樣嘢好多人唔記得帶，你估係咩？

✅ 答案：輕便摺疊雨衣／便攜雨衣（可收納放袋；朝早睇落有陽光，下午驟雨同晚上狂風雷暴先至用得着；唔硬銷品牌）

「朝早部分時間有陽光就當唔會落雨、雨衣留喺屋企」最易中伏：下午有幾陣驟雨，晚上驟雨逐漸增多，局部地區有狂風雷暴。行康城站／商場天橋一陣，好多人只記電話，輕便摺疊雨衣反而留喺屋企。

點解今日特別要講？（根據今日天文台公開資料，只適用於 11月13日）
1️⃣ 今日大致多雲，部分時間有陽光；下午有幾陣驟雨，晚上驟雨逐漸增多，局部地區有狂風雷暴；顯著降雨概率中高
2️⃣ 東風 4 級，離岸 5 級，晚上高地間中 6 級；氣溫約 23–27°C；相對濕度約 65–95%
3️⃣ 早上將軍澳約 24°C；天文台約 25°C、相對濕度約 78%；京士柏 UV 過去一小時約 0.9（低）（約 09:00）；今早午夜至上午9時天文台最低 24.0°C
4️⃣ 現時並無特別天氣警告生效；九天天氣概況：受高空擾動影響，今明兩日華南有驟雨及幾陣狂風雷暴；展望明日初時雨勢頗大及有幾陣狂風雷暴，日間驟雨減少，天色好轉

🧥 康城小貼士（生活經驗分享）
• 袋裡或多帶一件輕便摺疊雨衣：出閘／天橋突然落雨先着，入商場再收
• 朝早有陽光都唔等於午後冇驟雨，今晚局部仲有狂風雷暴
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日出門有冇帶輕便摺疊雨衣？留言：A 成日帶／B 落雨先知着／C 留喺屋企先醒 🙋

想知商戶試投／露出位（自助）：
https://hujhkukkyjkuy.github.io/lohas-life-forum/#/rates

#今日問題 #摺疊雨衣 #輕便雨衣 #午後驟雨 #狂風雷暴 #康城站 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`🧥`,likes:0,commentsCount:0,createdAt:`2026-11-13T09:50:00+08:00`,tags:[`今日問題`,`摺疊雨衣`,`輕便雨衣`,`午後驟雨`,`狂風雷暴`,`康城`],coverEmoji:`🧥`,gradient:`linear-gradient(135deg, #f8fafc, #ecfdf5)`,disclaimer:`非廣告；天氣以香港天文台當日公布為準，只適用於 2026年11月13日。提醒僅供參考，請自行判斷。`},{id:`p105`,title:`今日問題｜星期四天氣回暖，大致天晴日間乾燥——返工行康城站／商場天橋，袋裡有一樣嘢好多人唔記得帶？🕶️`,body:`❓今日問題：11月12日（四）天文台話一股偏東氣流正影響廣東沿岸。本港地區今日天氣預測：大致天晴。日間乾燥。今晚漸轉多雲。吹和緩東至東北風，初時離岸風勢清勁。朝早返工行去康城站／商場天橋一陣，袋裡有一樣嘢好多人唔記得帶，你估係咩？

✅ 答案：太陽眼鏡／墨鏡（細副放袋得；天晴回暖行天橋同商場玻璃反光最易刺眼；唔硬銷品牌）

「11月回暖最高約27度就當唔曬、眼鏡留喺屋企」最易中伏：過咗幾日清涼乾燥，今日氣溫明顯回升、日間大致天晴，天橋同商場玻璃天花一反光就好刺眼。好多人只記電話同外套，太陽眼鏡反而留喺屋企。

點解今日特別要講？（根據今日天文台公開資料，只適用於 11月12日）
1️⃣ 今日大致天晴、日間乾燥；今晚漸轉多雲；顯著降雨概率低
2️⃣ 東至東北風 4 級，初時離岸 5 級；氣溫約 22–27°C；相對濕度約 55–85%
3️⃣ 早上將軍澳約 25°C；天文台約 23°C、相對濕度約 71%；京士柏 UV 過去一小時約 1（低）（約 09:00）；今早午夜至上午9時天文台最低 21.9°C
4️⃣ 現時並無特別天氣警告生效（紅色火災危險警告同強烈季候風信號已不在生效之列）；九天天氣概況：受偏東氣流影響，今日廣東沿岸氣溫回升；展望明日稍後至星期六初時有驟雨

🕶️ 康城小貼士（生活經驗分享）
• 袋裡或多帶一副太陽眼鏡：出閘／天橋日光同玻璃反光先戴，入商場再收
• 回暖天晴：唔好因為朝早 UV 仲低就當全日都唔刺眼，日間先最明顯
• 日間乾燥：記得補水
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日出門有冇帶太陽眼鏡？留言：A 成日帶／B 刺眼先知戴／C 留喺屋企先醒 🙋

想知商戶試投／露出位（自助）：
https://hujhkukkyjkuy.github.io/lohas-life-forum/#/rates

#今日問題 #太陽眼鏡 #墨鏡 #天氣回暖 #天晴乾燥 #康城站 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`🕶️`,likes:0,commentsCount:0,createdAt:`2026-11-12T09:50:00+08:00`,tags:[`今日問題`,`太陽眼鏡`,`墨鏡`,`天氣回暖`,`天晴乾燥`,`康城`],coverEmoji:`🕶️`,gradient:`linear-gradient(135deg, #fffbeb, #ecfdf5)`,disclaimer:`非廣告；天氣以香港天文台當日公布為準，只適用於 2026年11月12日。提醒僅供參考，請自行判斷。`},{id:`p104`,title:`今日問題｜星期三天晴乾燥，日夜溫差頗大——返工行康城站／商場天橋，袋裡有一樣嘢好多人唔記得帶？🧴`,body:`❓今日問題：11月11日（三）天文台話乾燥的東北季候風正為廣東沿岸帶來晴朗的天氣。本港地區今日天氣預測：天晴乾燥。吹和緩北至東北風。朝早返工行去康城站／商場天橋一陣，袋裡有一樣嘢好多人唔記得帶，你估係咩？

✅ 答案：便攜護手霜／潤手霜（細支放袋得；天晴乾燥同商場冷氣最易令手背乾；唔硬銷品牌）

「天晴日間最高約25度就當唔乾燥、護手霜留喺屋企」最易中伏：相對濕度可以低至約40%，天橋位乾燥北至東北風一吹、入商場冷氣再開，手背同指尖最易乾繃。好多人只記電話同水，護手霜反而留喺屋企。

點解今日特別要講？（根據今日天文台公開資料，只適用於 11月11日）
1️⃣ 今日天晴乾燥；顯著降雨概率低
2️⃣ 北至東北風 4 級；氣溫約 18–25°C；相對濕度約 40–70%
3️⃣ 早上將軍澳約 21°C；天文台約 20°C、相對濕度約 55%；京士柏 UV 過去一小時約 1（低）（約 09:00）；今早午夜至上午9時天文台最低 18.0°C
4️⃣ 現正發出紅色火災危險警告（11月9日 06:10 起，火災危險性極高）；九天天氣概況：今明兩日普遍晴朗及乾燥，早上清涼，日夜溫差頗大；展望本週後期氣溫回升，星期五稍後及星期六初時有幾陣驟雨

🧴 康城小貼士（生活經驗分享）
• 袋裡或多帶一支細支護手霜：出閘／天橋先抹一抹，入商場冷氣都用得着
• 天晴乾燥：記得補水，手同唇都容易乾
• 紅色火災危險警告日：山火風險極高，商場／短行夠用，唔好行入乾草斜坡，唔留火種
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日出門有冇帶護手霜／潤手霜？留言：A 成日帶／B 手乾咗先知搽／C 留喺屋企先醒 🙋

想知商戶試投／露出位（自助）：
https://hujhkukkyjkuy.github.io/lohas-life-forum/#/rates

#今日問題 #護手霜 #潤手霜 #天晴乾燥 #日夜溫差 #紅色火災危險警告 #康城站 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`🧴`,likes:0,commentsCount:0,createdAt:`2026-11-11T09:50:00+08:00`,tags:[`今日問題`,`護手霜`,`潤手霜`,`天晴乾燥`,`日夜溫差`,`康城`],coverEmoji:`🧴`,gradient:`linear-gradient(135deg, #f8fafc, #ecfdf5)`,disclaimer:`非廣告；天氣以香港天文台當日公布為準，只適用於 2026年11月11日。提醒僅供參考，請自行判斷。`},{id:`p103`,title:`今日問題｜星期二早上清涼，日間漸轉天晴及非常乾燥，再創入秋最低溫——返工行康城站／商場天橋，袋裡有一樣嘢好多人唔記得帶？☕`,body:`❓今日問題：11月10日（二）天文台話受強烈東北季候風影響，廣東沿岸今早天氣清涼。本港方面，天文台錄得最低氣溫17.5度，是入秋以來的最低紀錄，而新界普遍再低一兩度。初時部分時間多雲。日間漸轉天晴及非常乾燥。吹和緩至清勁偏北風，初時離岸及高地吹強風。朝早返工行去康城站／商場天橋一陣，袋裡有一樣嘢好多人唔記得帶，你估係咩？

✅ 答案：保溫杯／保溫瓶（裝暖飲；細支放袋得；唔硬銷品牌）

「日間最高約23度就當唔凍、暖水杯留喺屋企」最易中伏：朝早將軍澳約16度，天橋／站口北風一吹，凍水反而更凍喉。好多人只記電話同凍水樽，保溫杯反而留喺屋企。

點解今日特別要講？（根據今日天文台公開資料，只適用於 11月10日）
1️⃣ 今日早上清涼，部分時間多雲；日間漸轉天晴及非常乾燥；顯著降雨概率低
2️⃣ 北風 4 至 5 級，初時離岸及高地 6 級；氣溫約 17–23°C；相對濕度約 35–60%
3️⃣ 早上將軍澳約 16°C；天文台約 18°C、相對濕度約 43%；京士柏 UV 過去一小時約 0.5（低）（約 09:00）；今早天文台最低 17.5°C（入秋以來最低）
4️⃣ 現正發出強烈季候風信號（11月9日 06:10 起）及紅色火災危險警告（火災危險性極高）；特別提示：預料本港吹偏北強風，提防海面大浪；展望明日日夜溫差頗大，早上新界仍然清涼

☕ 康城小貼士（生活經驗分享）
• 袋裡或多帶一支保溫杯：出閘／天橋先啜啖暖飲，入商場都用得着
• 非常乾燥：記得補水，朝早用溫水更舒服
• 強烈季候風：海旁／天橋位風涼感明顯，提防海面大浪
• 紅色火災危險警告日：山火風險極高，商場／短行夠用，唔好行入乾草斜坡，唔留火種
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日出門有冇帶保溫杯／保溫瓶？留言：A 成日帶／B 凍咗先知帶／C 留喺屋企先醒 🙋

想知商戶試投／露出位（自助）：
https://hujhkukkyjkuy.github.io/lohas-life-forum/#/rates

#今日問題 #保溫杯 #保溫瓶 #入秋最低溫 #非常乾燥 #強烈季候風 #康城站 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`☕`,likes:0,commentsCount:0,createdAt:`2026-11-10T09:50:00+08:00`,tags:[`今日問題`,`保溫杯`,`保溫瓶`,`入秋最低溫`,`非常乾燥`,`康城`],coverEmoji:`☕`,gradient:`linear-gradient(135deg, #fff7ed, #ecfdf5)`,disclaimer:`非廣告；天氣以香港天文台當日公布為準，只適用於 2026年11月10日。提醒僅供參考，請自行判斷。`},{id:`p102`,title:`今日問題｜星期一天晴乾燥，清勁偏北風離岸強風高地烈風，入秋以來最低溫——返工行康城站／商場天橋，袋裡有一樣嘢好多人唔記得帶？🧣`,body:`❓今日問題：11月9日（一）天文台話與冷鋒相關的強烈東北季候風正影響廣東沿岸。本港方面，今早天文台錄得最低氣溫23.2度，是今年入秋以來的最低紀錄。天晴乾燥。吹清勁偏北風，離岸吹強風，高地達烈風程度。晚上市區氣溫進一步下降至最低約19度，新界再低一兩度。朝早返工行去康城站／商場天橋一陣，袋裡有一樣嘢好多人唔記得帶，你估係咩？

✅ 答案：薄頸巾／薄圍巾（擋偏北強風；天橋位頸最凍，入商場可除；唔硬銷品牌）

「天晴日間約26度就當唔使圍頸、頸巾留喺屋企」最易中伏：強烈季候風一嚟，天橋／站口北風最先吹到頸同耳背凍；夜晚再降至約19度。好多人只記電話同水，薄頸巾反而留喺屋企。

點解今日特別要講？（根據今日天文台公開資料，只適用於 11月9日）
1️⃣ 今日天晴乾燥；晚上市區最低約19度，新界再低一兩度；顯著降雨概率低
2️⃣ 北風 5 級，離岸 6 級，高地達 8 級；氣溫約 19–26°C；相對濕度約 45–80%
3️⃣ 早上將軍澳約 24°C；天文台約 24°C、相對濕度約 55%；京士柏 UV 過去一小時約 1（低）（約 09:00）；今早天文台最低 23.2°C（入秋以來最低）
4️⃣ 現正發出強烈季候風信號（06:10 起）及紅色火災危險警告（火災危險性極高）；特別提示：吹偏北強風，提防海面大浪；注意保暖，關顧長者及慢性病患者；展望明早市區最低約16度，新界再低一兩度

🧣 康城小貼士（生活經驗分享）
• 袋裡或多帶一條薄頸巾：天橋／站口擋風，入商場可除
• 強烈季候風：海旁／天橋位風涼感明顯，頸同耳背最易凍
• 紅色火災危險警告日：山火風險極高，商場／短行夠用，唔好行入乾草斜坡，唔留火種
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日出門有冇帶薄頸巾／薄圍巾？留言：A 成日帶／B 風涼先知圍／C 留喺屋企先醒 🙋

想知商戶試投／露出位（自助）：
https://hujhkukkyjkuy.github.io/lohas-life-forum/#/rates

#今日問題 #薄頸巾 #薄圍巾 #強烈季候風 #入秋最低溫 #天晴乾燥 #康城站 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`🧣`,likes:0,commentsCount:0,createdAt:`2026-11-09T09:50:00+08:00`,tags:[`今日問題`,`薄頸巾`,`薄圍巾`,`強烈季候風`,`入秋最低溫`,`康城`],coverEmoji:`🧣`,gradient:`linear-gradient(135deg, #f8fafc, #ecfdf5)`,disclaimer:`非廣告；天氣以香港天文台當日公布為準，只適用於 2026年11月9日。提醒僅供參考，請自行判斷。`},{id:`p101`,title:`今日問題｜星期日部分時間有陽光，早晚有一兩陣雨，日間最高約28度，東至東北風初時離岸強風——週末尾行康城海旁／商場外，袋裡有一樣嘢好多人唔記得加？👕`,body:`❓今日問題：11月8日（日）天文台話一股達強風程度的東北季候風正影響廣東沿岸；覆蓋該區的雲帶逐漸轉薄。本港：部分時間有陽光。早晚有一兩陣雨。日間最高氣溫約28度。吹和緩至清勁東至東北風，初時離岸及高地吹強風。週末尾行去康城海旁／商場外一陣，袋裡有一樣嘢好多人唔記得加，你估係咩？

✅ 答案：薄長袖／冷衫（日間仍暖，但強烈季候風持續；展望明早偏北強風天氣較涼，夜晚溫差開始明顯）

「日間有陽光約28度就淨著短袖出街」，最易中伏：海旁風一勁、夜晚同星期一朝早一轉涼，短袖即刻唔夠。好多人只記電話同水，薄長袖反而留喺屋企。

點解今日特別要講？（根據今日天文台公開資料，只適用於 11月8日）
1️⃣ 今日部分時間有陽光；早晚有一兩陣雨；日間最高約28度
2️⃣ 東至東北風 4 至 5 級，初時離岸及高地 6 級；氣溫約 24–28°C；相對濕度約 78%（天文台）
3️⃣ 早上將軍澳約 23°C；天文台約 25°C、京士柏約 24°C（約 07:45）
4️⃣ 現正發出強烈季候風信號；展望明早轉吹偏北強風，天氣較涼，日間漸轉天晴乾燥，晚上氣溫進一步下降；星期二及星期三早上普遍清涼，市區最低氣溫在 18 度以下

👕 康城小貼士（生活經驗分享）
• 袋裡或多帶一件薄長袖／冷衫：日間可披膊，夜晚同星期一朝早用得着
• 強烈季候風：海旁／天橋位風涼感明顯，短袖出街記得加一層
• 早晚陣雨：細摺遮可備；離岸風大時握穩
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日出門有冇帶薄長袖／冷衫？留言：A 成日帶／B 轉涼先知著／C 留喺屋企先醒 🙋

想知商戶試投／露出位（自助）：
https://hujhkukkyjkuy.github.io/lohas-life-forum/#/rates

#今日問題 #薄長袖 #冷衫 #強烈季候風 #轉涼 #週末海旁 #康城站 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`👕`,likes:0,commentsCount:0,createdAt:`2026-11-08T08:00:00+08:00`,tags:[`今日問題`,`薄長袖`,`冷衫`,`強烈季候風`,`轉涼`,`康城`],coverEmoji:`👕`,gradient:`linear-gradient(135deg, #ecfdf5, #d1fae5)`,disclaimer:`非廣告；天氣以香港天文台當日公布為準，只適用於 2026年11月8日。提醒僅供參考，請自行判斷。`},{id:`p100`,title:`今日問題｜星期六大致多雲，早晚有一兩陣雨，日間短暫陽光約29度，清勁偏東風離岸間中強風——週末行康城海旁／商場外，袋裡有一樣嘢好多人唔記得帶？🧥`,body:`❓今日問題：11月7日（六）天文台話一股達強風程度的東北季候風正影響廣東沿岸。本港：大致多雲，早晚有一兩陣雨。日間短暫時間有陽光，最高氣溫約29度。吹清勁偏東風，離岸及高地間中吹強風。週末行去康城海旁／商場外一陣，袋裡有一樣嘢好多人唔記得帶，你估係咩？

✅ 答案：薄風褸／輕便外套（擋離岸強風；雨陣過後風仍大，短行都有用）

「睇天多雲有陽光就覺得唔使加衫」，最易中伏：海旁／天橋位風一嚟，短袖即刻覺得凍。好多人只記電話同水，風褸反而留喺屋企。

點解今日特別要講？（根據今日天文台公開資料，只適用於 11月7日）
1️⃣ 今日大致多雲，早晚有一兩陣雨；日間短暫時間有陽光；顯著降雨概率低
2️⃣ 東風 5 級，離岸及高地間中達 7 級；氣溫約 26–29°C；相對濕度約 70–90%
3️⃣ 早上將軍澳約 25°C；天文台約 26°C、相對濕度約 77%（約 08:00）
4️⃣ 現時無特別天氣警告；達強風程度東北季候風影響沿岸；展望明日初時風勢仍大；星期一早上轉偏北強風，天氣較涼，日間漸轉天晴乾燥，星期二及星期三市區最低約 18°C，新界清涼

🧥 康城小貼士（生活經驗分享）
• 袋裡或多帶一件薄風褸：海旁／天橋擋風，入商場可除
• 早晚陣雨：細摺遮可備，但離岸風大時握穩，唔好硬撐大遮
• 週末海旁影相：風大企穩，欄邊小心；返屋企再諗星期一轉涼加衫
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日出門有冇帶薄風褸／輕便外套？留言：A 成日帶／B 風大先知著／C 留喺屋企先醒 🙋

想知商戶試投／露出位（自助）：
https://hujhkukkyjkuy.github.io/lohas-life-forum/#/rates

#今日問題 #薄風褸 #輕便外套 #清勁東風 #離岸強風 #週末海旁 #康城站 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`🧥`,likes:0,commentsCount:0,createdAt:`2026-11-07T08:15:00+08:00`,tags:[`今日問題`,`薄風褸`,`輕便外套`,`清勁東風`,`離岸強風`,`康城`],coverEmoji:`🧥`,gradient:`linear-gradient(135deg, #eff6ff, #dbeafe)`,disclaimer:`非廣告；天氣以香港天文台當日公布為準，只適用於 2026年11月7日。提醒僅供參考，請自行判斷。`},{id:`p99`,title:`今日問題｜星期五大致多雲，部分時間有陽光，局部地區有一兩陣微雨，稍後風勢清勁——返工行康城站／商場天橋，袋裡有一樣嘢好多人唔記得帶？🌂`,body:`❓今日問題：11月6日（五）天文台話一股東北季候風正影響廣東沿岸。本港：大致多雲，部分時間有陽光，局部地區有一兩陣微雨。吹和緩偏東風，稍後風勢清勁。朝早返工行去康城站／商場天橋一陣，袋裡有一樣嘢好多人唔記得帶，你估係咩？

✅ 答案：袖珍摺遮／可摺雨傘（袋口得；唔硬銷品牌）

「局部一兩陣微雨就當行兩步唔濕、遮留喺屋企」最易中伏：天橋／站口無篷位突然落微雨，電話同膊頭最先濕；週末展望風勢頗大有雨，袖珍摺遮放袋口最穩。好多人只記電話同水，遮反而留喺屋企。

點解今日特別要講？（根據今日天文台公開資料，只適用於 11月6日）
1️⃣ 今日大致多雲，部分時間有陽光，局部地區有一兩陣微雨；顯著降雨概率低
2️⃣ 東風 3 至 4 級，稍後 5 級；氣溫約 26–30°C；相對濕度約 70–90%
3️⃣ 早上將軍澳約 27°C；天文台約 28°C、相對濕度約 79%；京士柏 UV 過去一小時約 1（低）（約 09:00）
4️⃣ 現時無特別天氣警告；東北季候風影響沿岸；展望週末風勢頗大，早晚有一兩陣雨；下星期一轉偏北強風，氣溫顯著下降，星期二及星期三早上市區降至 20°C 以下，新界清涼

🌂 康城小貼士（生活經驗分享）
• 袖珍摺遮／可摺雨傘放袋口：天橋／站口突嚟微雨可即開，入商場再收細
• 日間約 26–30°C、局部微雨＋稍後風勢清勁：大遮易擋手，袋口細遮更方便
• 週末展望風頗大有雨：今日開始養成「遮喺袋」習慣，唔使週末先急搵
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日出門有冇帶袖珍摺遮／可摺雨傘？留言：A 成日帶／B 落地先知用／C 留喺屋企先醒 🙋

想知商戶試投／露出位（自助）：
https://hujhkukkyjkuy.github.io/lohas-life-forum/#/rates

#今日問題 #袖珍摺遮 #可摺雨傘 #微雨 #多雲 #返工短行 #康城站 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`🌂`,likes:0,commentsCount:0,createdAt:`2026-11-06T09:30:00+08:00`,tags:[`今日問題`,`袖珍摺遮`,`可摺雨傘`,`微雨`,`多雲`,`康城`],coverEmoji:`🌂`,gradient:`linear-gradient(135deg, #eff6ff, #dbeafe)`,disclaimer:`非廣告；天氣以香港天文台當日公布為準，只適用於 2026年11月6日。提醒僅供參考，請自行判斷。`},{id:`p98`,title:`今日問題｜星期四部分時間有陽光，日間炎熱——返工行康城站／商場／海旁短行，袋裡有一樣嘢好多人唔記得帶？🧢`,body:`❓今日問題：11月5日（四）天文台話廣東地區風勢微弱。本港：部分時間有陽光。日間炎熱。吹微風。朝早返工行去康城站／入商場／海旁短行一陣，袋裡有一樣嘢好多人唔記得帶，你估係咩？

✅ 答案：遮陽帽／鴨舌帽（可摺或掛袋；唔硬銷品牌）

「出咗太陽就當行兩步唔使遮頭、帽留喺屋企」最易中伏：日間炎熱再加天橋／海旁反光，頭頂最易曬。好多人只記電話同水，入商場冷氣前先知帽唔喺袋。

點解今日特別要講？（根據今日天文台公開資料，只適用於 11月5日）
1️⃣ 今日部分時間有陽光；日間炎熱；顯著降雨概率低
2️⃣ 微風約 2 級；氣溫約 26–30°C；相對濕度約 65–90%
3️⃣ 早上將軍澳約 26°C；天文台約 27°C、相對濕度約 82%；京士柏 UV 過去一小時約 1（低）（約 09:00）
4️⃣ 現時無特別天氣警告；廣東地區風勢微弱；展望明日日間部分時間有陽光，晚上至週末吹偏東強風；下星期一轉偏北風，稍後氣溫顯著下降，星期二及星期三早上約 20、21°C

🧢 康城小貼士（生活經驗分享）
• 可摺／掛袋遮陽帽或鴨舌帽放袋口：天橋／海旁反光位戴，入商場冷氣再收
• 日間約 26–30°C、部分時間有陽光：短行都易曬頭，帽比臨時用手擋實用
• 微風低雨概率：唔使為雨煩，反而要防太陽；帽唔好亂掉，入商場再執
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日出門有冇帶遮陽帽／鴨舌帽？留言：A 成日帶／B 落地先知用／C 留喺屋企先醒 🙋

想知商戶試投／露出位（自助）：
https://hujhkukkyjkuy.github.io/lohas-life-forum/#/rates

#今日問題 #遮陽帽 #鴨舌帽 #日間炎熱 #部分時間有陽光 #返工短行 #康城站 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`🧢`,likes:0,commentsCount:0,createdAt:`2026-11-05T09:30:00+08:00`,tags:[`今日問題`,`遮陽帽`,`鴨舌帽`,`日間炎熱`,`有陽光`,`康城`],coverEmoji:`🧢`,gradient:`linear-gradient(135deg, #fffbeb, #fef3c7)`,disclaimer:`非廣告；天氣以香港天文台當日公布為準，只適用於 2026年11月5日。提醒僅供參考，請自行判斷。`},{id:`p97`,title:`今日問題｜星期三大致多雲，早晚有一兩陣雨，日間部分時間天色明朗，離岸及高地初時間中強風——返工行康城站／商場，袋裡有一樣嘢好多人唔記得帶？🧻`,body:`❓今日問題：11月4日（三）天文台話一股偏東氣流正影響廣東沿岸；一道雲帶覆蓋該區。大致多雲，早晚有一兩陣雨。日間部分時間天色明朗。吹和緩至清勁東風，初時離岸及高地間中吹強風。朝早返工行去康城站／入商場一陣，袋裡有一樣嘢好多人唔記得帶，你估係咩？

✅ 答案：便攜濕紙巾（袖珍包裝放袋口得；唔硬銷品牌）

「早晚落一兩陣就當抹乾衫得、濕紙巾唔使帶」最易中伏：高濕度＋陣雨，電話螢幕、手同袋口最易濕黏；入商場冷氣前抹一抹先乾爽。好多人只記電話同水，濕紙巾反而留喺屋企。

點解今日特別要講？（根據今日天文台公開資料，只適用於 11月4日）
1️⃣ 今日大致多雲；早晚有一兩陣雨；日間部分時間天色明朗；顯著降雨概率低
2️⃣ 東風 4 至 5 級，初時離岸及高地間中 6 級；氣溫約 25–28°C；相對濕度約 75–90%
3️⃣ 早上將軍澳約 26°C；天文台約 26°C、相對濕度約 83%；京士柏 UV 過去一小時約 0.7（低）（約 09:00）
4️⃣ 現時無特別天氣警告；偏東氣流＋雲帶影響沿岸；展望未來一兩日部分時間有陽光，星期五稍後至週末吹偏東強風，下週初轉偏北風氣溫逐漸下降

🧻 康城小貼士（生活經驗分享）
• 袖珍濕紙巾放袋口：陣雨後抹手／電話／袋面，入商場冷氣再收
• 相對濕度偏高約 75–90%：天橋／無篷位濕黏感重，抹完手先揸扶手較舒服
• 日間約 25–28°C、雨後路面濕滑：天橋慢行；濕紙巾唔好亂掉，入商場垃圾桶
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日出門有冇帶便攜濕紙巾？留言：A 成日帶／B 落地先知用／C 留喺屋企先醒 🙋

想知商戶試投／露出位（自助）：
https://hujhkukkyjkuy.github.io/lohas-life-forum/#/rates

#今日問題 #便攜濕紙巾 #早晚有雨 #高濕度 #返工短行 #康城站 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`🧻`,likes:0,commentsCount:0,createdAt:`2026-11-04T09:30:00+08:00`,tags:[`今日問題`,`便攜濕紙巾`,`早晚有雨`,`高濕度`,`返工`,`康城`],coverEmoji:`🧻`,gradient:`linear-gradient(135deg, #f0fdfa, #ecfeff)`,disclaimer:`非廣告；天氣以香港天文台當日公布為準，只適用於 2026年11月4日。提醒僅供參考，請自行判斷。`},{id:`p96`,title:`今日問題｜星期二大致多雲，早晚有幾陣雨，日間部分時間天色明朗，離岸及高地間中吹強風——返工行康城站天橋／商場，袋裡有一樣嘢好多人唔記得帶？🧥`,body:`❓今日問題：11月3日（二）天文台話一股偏東氣流正影響廣東沿岸；一道雲帶覆蓋該區。大致多雲。早晚有幾陣雨。日間部分時間天色明朗。吹和緩至清勁東風，離岸及高地間中吹強風。朝早返工行去康城站天橋／入商場一陣，袋裡有一樣嘢好多人唔記得帶，你估係咩？

✅ 答案：輕便雨衣／薄雨褸（可摺細放袋；唔硬銷品牌）

「早晚有幾陣雨就當撐傘得、雨衣唔使帶」最易中伏：離岸及高地間中強風，大風位撐傘易翻；行康城站天橋／無篷位時，可摺細嘅輕便雨衣更穩。好多人只記電話同水，雨衣反而留喺屋企。

點解今日特別要講？（根據今日天文台公開資料，只適用於 11月3日）
1️⃣ 今日大致多雲；早晚有幾陣雨；日間部分時間天色明朗；顯著降雨概率中低
2️⃣ 東風 4 至 5 級，離岸及高地間中 6 級；氣溫約 26–29°C；相對濕度約 70–90%
3️⃣ 早上將軍澳約 25°C；天文台約 26°C、相對濕度約 85%；京士柏 UV 過去一小時約 0.4（低）（約 09:00）
4️⃣ 現時無特別天氣警告；偏東氣流＋雲帶影響沿岸；展望明日風勢仍然較大，星期四部分時間有陽光，星期五風勢逐漸增強，週末期間吹偏東強風

🧥 康城小貼士（生活經驗分享）
• 輕便雨衣／薄雨褸摺細放袋口：早晚陣雨＋天橋／無篷位先著，入商場再收
• 離岸及高地間中強風：大風位撐傘易翻，雨衣更穩；執好袋口唔好畀風吹走
• 日間約 26–29°C、相對濕度偏高：雨後路面濕滑，天橋慢行
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日出門有冇帶輕便雨衣／薄雨褸？留言：A 成日帶／B 落地先知用／C 留喺屋企先醒 🙋

想知商戶試投／露出位（自助）：
https://hujhkukkyjkuy.github.io/lohas-life-forum/#/rates

#今日問題 #輕便雨衣 #薄雨褸 #早晚有雨 #東風較大 #返工短行 #康城站 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`🧥`,likes:0,commentsCount:0,createdAt:`2026-11-03T09:30:00+08:00`,tags:[`今日問題`,`輕便雨衣`,`薄雨褸`,`早晚有雨`,`東風`,`康城`],coverEmoji:`🧥`,gradient:`linear-gradient(135deg, #f0f9ff, #e0f2fe)`,disclaimer:`非廣告；天氣以香港天文台當日公布為準，只適用於 2026年11月3日。提醒僅供參考，請自行判斷。`},{id:`p95`,title:`今日問題｜星期一大致天晴、日間炎熱，市區最高約31度，稍後有一兩陣微雨——返工行康城站／商場，袋裡有一樣嘢好多人唔記得帶？🧊`,body:`❓今日問題：11月2日（一）天文台話大致天晴，日間炎熱；稍後部分時間多雲，有一兩陣微雨。吹輕微至和緩偏東風。市區最高約31度，新界再高一兩度。朝早返工行去康城站／入商場一陣，袋裡有一樣嘢好多人唔記得帶，你估係咩？

✅ 答案：涼感巾／冰涼毛巾（可摺細放袋；唔硬銷品牌）

「日間炎熱就當行兩步唔使抹汗、巾留喺屋企」最易中伏：近 31°C 再加返工短行，出閘天橋同無篷位最焗。好多人只記電話同水，涼感巾反而唔喺袋。

點解今日特別要講？（根據今日天文台公開資料，只適用於 11月2日）
1️⃣ 今日大致天晴；日間炎熱；稍後部分時間多雲，有一兩陣微雨；市區最高約 31°C，新界再高一兩度；顯著降雨概率低
2️⃣ 東風 2 至 3 級；氣溫約 26–31°C；相對濕度約 65–90%
3️⃣ 早上將軍澳約 28°C；天文台約 28°C、相對濕度約 76%（約 09:00）
4️⃣ 現時無特別天氣警告；廣東沿岸風勢微弱、天色大致良好；展望未來一兩日風勢較大

🧊 康城小貼士（生活經驗分享）
• 涼感巾摺細放袋口：出閘／天橋短行抹汗降溫，入商場冷氣再收
• 日間炎熱近 31°C：正午少喺無遮陰位企耐；可揀有篷走廊
• 稍後或有一兩陣微雨：巾＋輕便遮雨準備，雨後路面濕滑慢行
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日出門有冇帶涼感巾？留言：A 成日帶／B 焗到先知用／C 留喺屋企先醒 🙋

想知商戶試投／露出位（自助）：
https://hujhkukkyjkuy.github.io/lohas-life-forum/#/rates

#今日問題 #涼感巾 #日間炎熱 #一兩陣微雨 #返工短行 #康城站 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`🧊`,likes:0,commentsCount:0,createdAt:`2026-11-02T09:30:00+08:00`,tags:[`今日問題`,`涼感巾`,`日間炎熱`,`一兩陣微雨`,`返工`,`康城`],coverEmoji:`🧊`,gradient:`linear-gradient(135deg, #ecfeff, #cffafe)`,disclaimer:`非廣告；天氣以香港天文台當日公布為準，只適用於 2026年11月2日。提醒僅供參考，請自行判斷。`},{id:`p94`,title:`今日問題｜星期日大致多雲，初時有一兩陣微雨，日間短暫陽光約29度——週末行康城海旁／商場外，袋裡有一樣嘢好多人唔記得帶？☂️`,body:`❓今日問題：11月1日（日）天文台話大致多雲，初時有一兩陣微雨。日間短暫時間有陽光，最高氣溫約29度。吹和緩偏東風，初時離岸風勢間中清勁。週末行康城海旁／商場外短行，袋裡有一樣嘢好多人唔記得帶，你估係咩？

✅ 答案：摺疊雨傘（輕便短柄都得；唔硬銷品牌）

「朝早落幾滴就當完、傘唔帶出街」最易中伏：初時一兩陣微雨，行海旁／無篷位先中雨，入商場先乾。好多人只記電話同水，摺疊傘反而留喺屋企。

點解今日特別要講？（根據今日天文台公開資料，只適用於 11月1日）
1️⃣ 今日大致多雲；初時有一兩陣微雨；日間短暫時間有陽光；市區最高約 29°C；顯著降雨概率低
2️⃣ 東風 4 級，初時離岸間中 5 級；氣溫約 26–29°C；相對濕度約 70–90%
3️⃣ 早上將軍澳約 26°C；天文台約 26°C、相對濕度約 79%（約 08:00）
4️⃣ 現時無特別天氣警告；偏東氣流＋雲帶影響沿岸；展望明日部分時間有陽光，其後一兩日風勢較大

☂️ 康城小貼士（生活經驗分享）
• 週末短行：摺疊傘放袋口，初時微雨先開，雨停再收
• 日間短暫有陽光近 29°C：雨後路面濕滑，天橋／海旁慢行
• 初時離岸風間中清勁：開傘執好，大風位可轉有篷走廊
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日出門有冇帶摺疊傘？留言：A 成日帶／B 落地先知用／C 留喺屋企先醒 🙋

想知商戶試投／露出位（自助）：
https://hujhkukkyjkuy.github.io/lohas-life-forum/#/rates

#今日問題 #摺疊雨傘 #一兩陣微雨 #短暫陽光 #週末海旁 #康城 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`☂️`,likes:0,commentsCount:0,createdAt:`2026-11-01T08:30:00+08:00`,tags:[`今日問題`,`摺疊雨傘`,`一兩陣微雨`,`短暫陽光`,`週末`,`康城`],coverEmoji:`☂️`,gradient:`linear-gradient(135deg, #eff6ff, #dbeafe)`,disclaimer:`非廣告；天氣以香港天文台當日公布為準，只適用於 2026年11月1日。提醒僅供參考，請自行判斷。`},{id:`p93`,title:`今日問題｜星期六大致天晴、日間乾燥，市區最高約29度——週末行康城海旁／商場外短行，有一樣嘢好多人唔記得戴？🧢`,body:`❓今日問題：10月31日（六）天文台話大致天晴。日間乾燥；市區最高約29度，新界再高一兩度。晚上漸轉多雲。吹和緩偏東風，稍後風勢間中清勁。週末行康城海旁／商場外短行，有一樣嘢好多人唔記得戴，你估係咩？

✅ 答案：遮陽帽／帽（擋日照、減晒黑；唔硬銷品牌）

「週末天晴當係涼涼哋行兩步、帽留喺屋企」最易中伏：日間乾燥近 29°C，海旁同無篷位日照強，好多人只記電話同水，遮陽帽反而唔喺袋。

點解今日特別要講？（根據今日天文台公開資料，只適用於 10月31日）
1️⃣ 今日大致天晴；日間乾燥；市區最高約 29°C，新界再高一兩度；顯著降雨概率低
2️⃣ 東風 3 至 4 級，稍後間中 5 級；氣溫約 25–29°C；相對濕度約 60–80%
3️⃣ 早上將軍澳約 24°C；天文台約 26°C、相對濕度約 78%（約 07:00）
4️⃣ 現時無特別天氣警告；高空反氣旋帶來大致晴朗天氣；展望明日大致多雲，初時有一兩陣雨

🧢 康城小貼士（生活經驗分享）
• 週末海旁短行：帽＋水一齊帶，無篷位先戴
• 日間乾燥近 29°C：正午少喺無遮陰位企耐；可轉商場室內行一段
• 稍後東風間中清勁：帽帶／帽繩執好，天橋位風更大
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日出門有冇戴／帶帽？留言：A 成日戴／B 晒到先知戴／C 留喺屋企先醒 🙋

想知商戶試投／露出位（自助）：
https://hujhkukkyjkuy.github.io/lohas-life-forum/#/rates

#今日問題 #遮陽帽 #天晴乾燥 #週末海旁 #康城 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`🧢`,likes:0,commentsCount:0,createdAt:`2026-10-31T08:30:00+08:00`,tags:[`今日問題`,`遮陽帽`,`天晴乾燥`,`週末`,`康城`],coverEmoji:`🧢`,gradient:`linear-gradient(135deg, #fff7ed, #ffedd5)`,disclaimer:`非廣告；天氣以香港天文台當日公布為準，只適用於 2026年10月31日。提醒僅供參考，請自行判斷。`},{id:`p92`,title:`今日問題｜星期五天晴、日間乾燥，市區最高約30度——行康城站／入商場，袋裡有一樣嘢好多人唔記得帶？🌀`,body:`❓今日問題：10月30日（五）天文台話天晴。日間乾燥；吹輕微至和緩偏東風。市區最高約30度，新界再高一兩度。朝早返工行去康城站／入商場一陣，袋裡有一樣嘢好多人唔記得帶，你估係咩？

✅ 答案：手提小風扇（充電款／夾袋款都得；唔硬銷品牌）

「天晴乾燥就當唔使帶扇、行兩步先覺得焗」最易中伏：日間近 30°C 再加乾燥，出閘短行同入商場過渡都易焗熱。好多人只記帶八達通同電話，細支手提扇反而留喺屋企。

點解今日特別要講？（根據今日天文台公開資料，只適用於 10月30日）
1️⃣ 今日天晴；日間乾燥；市區最高約 30°C，新界再高一兩度；顯著降雨概率低
2️⃣ 東風 2 至 3 級；氣溫約 25–30°C；相對濕度約 50–85%
3️⃣ 早上將軍澳約 27°C；天文台約 26°C、相對濕度約 77%（約 09:00）
4️⃣ 現時無特別天氣警告；高空反氣旋帶來大致良好天氣；展望明日日間大致天晴及乾燥，星期日雲量增多

🌀 康城小貼士（生活經驗分享）
• 細支充電手提扇放袋：出閘／天橋短行先開一陣，入商場再收
• 日間乾燥＋近 30°C：正午少喺無遮陰位企耐；可揀有篷位行
• 易焗日子：著透氣吸汗衫、補水；入冷氣先涼一陣再繼續
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日出門有冇帶手提扇？留言：A 成日帶／B 焗到先知用／C 留喺屋企先醒 🙋

想知商戶試投／露出位（自助）：
https://hujhkukkyjkuy.github.io/lohas-life-forum/#/rates

#今日問題 #手提小風扇 #天晴乾燥 #消暑 #返工短行 #康城站 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`🌀`,likes:0,commentsCount:0,createdAt:`2026-10-30T09:30:00+08:00`,tags:[`今日問題`,`手提小風扇`,`天晴乾燥`,`返工`,`康城`],coverEmoji:`🌀`,gradient:`linear-gradient(135deg, #ecfeff, #e0f2fe)`,disclaimer:`非廣告；天氣以香港天文台當日公布為準，只適用於 2026年10月30日。提醒僅供參考，請自行判斷。`},{id:`p91`,title:`今日問題｜星期四日間漸轉天晴及乾燥，最高約29度——行康城站／入商場冷氣後，有一樣嘢好多人唔記得搽？💄`,body:`❓今日問題：10月29日（四）天文台話漸轉天晴及乾燥；吹和緩至清勁東風。最高氣溫約29度。朝早返工行去康城站／入商場冷氣，有一樣嘢好多人唔記得搽，你估係咩？

✅ 答案：潤唇膏（乾燥天氣嘴唇易乾崩；唔硬銷品牌）

「朝早覺得唔使搽、入冷氣先知嘴唇乾」最易中伏：日間一轉乾燥，短行同冷氣來回都會乾。好多人只記帶八達通同電話，潤唇膏反而留喺屋企。

點解今日特別要講？（根據今日天文台公開資料，只適用於 10月29日）
1️⃣ 今日漸轉天晴及乾燥；最高約 29°C；顯著降雨概率低
2️⃣ 東風 4 至 5 級；氣溫約 25–29°C；相對濕度約 55–85%
3️⃣ 早上將軍澳約 27°C；天文台約 26°C、相對濕度約 66%（約 09:00）
4️⃣ 現時無特別天氣警告；影響廣東沿岸嘅東北季候風正逐漸緩和；展望未來一兩日日間大致天晴及乾燥，星期日雲量增多

💄 康城小貼士（生活經驗分享）
• 袋裡放支細潤唇膏：乾燥天同入商場冷氣都用得着，唔使追高價品牌
• 日間乾燥：短行帶水，正午少喺無遮陰位企耐
• 初時東風清勁：天橋／海旁位帽同袋口執好
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日出門有冇搽／帶潤唇膏？留言：A 成日帶／B 乾崩先知搽／C 留喺屋企先醒 🙋

想知商戶試投／露出位（自助）：
https://hujhkukkyjkuy.github.io/lohas-life-forum/#/rates

#今日問題 #潤唇膏 #天晴乾燥 #多雲轉晴 #返工短行 #康城站 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`💄`,likes:0,commentsCount:0,createdAt:`2026-10-29T10:05:00+08:00`,tags:[`今日問題`,`潤唇膏`,`天晴乾燥`,`返工`,`康城`],coverEmoji:`💄`,gradient:`linear-gradient(135deg, #fff1f2, #ffe4e6)`,disclaimer:`非廣告；天氣以香港天文台當日公布為準，只適用於 2026年10月29日。提醒僅供參考，請自行判斷。`},{id:`p90`,title:`今日問題｜星期三強烈季候風信號生效，離岸及高地吹強風，晚上有一兩陣微雨——行康城站天橋／海旁，有一樣嘢好多人唔記得帶？🧥`,body:`❓今日問題：10月28日（三）天文台話大致多雲，日間部分時間有陽光；晚上有一兩陣微雨。吹和緩至清勁東風，離岸及高地吹強風。強烈季候風信號生效。朝早返工行去康城站天橋／海旁位，有一樣嘢好多人唔記得帶，你估係咩？

✅ 答案：薄風褸／外套（擋離岸強風；雨陣過後風仍大，短行都有用）

「睇天多雲有陽光就覺得唔使加衫」，最易中伏：天橋位同海旁風一嚟，短袖即刻覺得凍。好多人只記帶八達通同電話，風褸反而留喺屋企。

點解今日特別要講？（根據今日天文台公開資料，只適用於 10月28日）
1️⃣ 今日大致多雲，日間部分時間有陽光；晚上有一兩陣微雨；氣溫約 25–28°C
2️⃣ 東風 4 至 5 級，離岸及高地 6 級；顯著降雨概率低
3️⃣ 早上將軍澳約 25°C；天文台約 26°C、相對濕度約 59%（約 09:00）
4️⃣ 強烈季候風信號生效；一股達強風程度東北季候風影響廣東沿岸；受東北季候風及天文大潮影響，今晚水位可比正常稍高，個別沿岸低窪或有輕微水浸；展望未來兩三日日間大致天晴及乾燥

🧥 康城小貼士（生活經驗分享）
• 袋裡或多帶一件薄風褸：天橋／海旁擋風，入商場可除
• 晚上微雨：摺遮可備，但離岸風大時握穩，唔好硬撐大遮
• 今晚天文大潮：海旁低窪少逗留，欄邊影相企穩
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日出門有冇帶薄風褸？留言：A 成日帶／B 風大先知著／C 留喺屋企先醒 🙋

想知商戶試投／露出位（自助）：
https://hujhkukkyjkuy.github.io/lohas-life-forum/#/rates

#今日問題 #薄風褸 #強烈季候風 #離岸強風 #一兩陣微雨 #康城站 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`🧥`,likes:0,commentsCount:0,createdAt:`2026-10-28T09:55:00+08:00`,tags:[`今日問題`,`薄風褸`,`強烈季候風`,`離岸強風`,`康城`],coverEmoji:`🧥`,gradient:`linear-gradient(135deg, #f8fafc, #e2e8f0)`,disclaimer:`非廣告；天氣以香港天文台當日公布為準，只適用於 2026年10月28日。提醒僅供參考，請自行判斷。`},{id:`p89`,title:`今日問題｜星期二早晚多雲、日間大致天晴，今晚有一兩陣微雨——返工袋裡有一樣嘢好多人唔記得帶？☂️`,body:`❓今日問題：10月27日（二）天文台話早晚部分時間多雲；日間大致天晴；今晚離岸間中吹強風，有一兩陣微雨。最高氣溫約30度。朝早返工行去康城站／商場，袋裡有一樣嘢好多人唔記得帶，你估係咩？

✅ 答案：摺疊雨傘／細遮（應付一兩陣微雨；日間轉晴都唔占地）

「日間睇天覺得唔使遮、夜晚先落兩滴」最易中伏：出門趕返工，細遮反而留喺屋企。好多人只記帶八達通同電話。

點解今日特別要講？（根據今日天文台公開資料，只適用於 10月27日）
1️⃣ 今日早晚部分時間多雲；日間大致天晴；晚上有一兩陣微雨；最高約 30°C
2️⃣ 東至東北風 4 至 5 級，晚上離岸間中 6 級；氣溫約 25–30°C；相對濕度約 55–95%；顯著降雨概率低
3️⃣ 早上將軍澳約 24°C；天文台約 26°C、相對濕度約 75%（約 09:00）
4️⃣ 現時無特別天氣警告；展望未來數日天色大致良好，明日至星期四初時風勢較大

☂️ 康城小貼士（生活經驗分享）
• 袋裡放把摺遮：一兩陣微雨夠用，轉晴摺返唔占地
• 今晚離岸風較大，海旁／天橋位握穩；日間短行照常
• 多雲潮濕朝早：門口地滑，出入梯間小心
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日出門有冇帶遮？留言：A 成日帶／B 落雨先知搵／C 留喺屋企先醒 🙋

想知商戶試投／露出位（自助）：
https://hujhkukkyjkuy.github.io/lohas-life-forum/#/rates

#今日問題 #摺疊雨傘 #一兩陣微雨 #日間天晴 #返工 #康城站 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`☂️`,likes:0,commentsCount:0,createdAt:`2026-10-27T09:55:00+08:00`,tags:[`今日問題`,`摺疊雨傘`,`一兩陣微雨`,`返工`,`康城`],coverEmoji:`☂️`,gradient:`linear-gradient(135deg, #eff6ff, #dbeafe)`,disclaimer:`非廣告；天氣以香港天文台當日公布為準，只適用於 2026年10月27日。提醒僅供參考，請自行判斷。`},{id:`p88`,title:`今日問題｜星期一大致天晴及乾燥，朝早返工行去康城站／商場，有一樣嘢好多人唔記得戴？🕶`,body:`❓今日問題：10月26日（一）天文台話大致天晴及乾燥；吹和緩東至東北風。朝早返工行去康城站／商場短行，有一樣嘢好多人唔記得戴，你估係咩？

✅ 答案：太陽眼鏡（遮太陽／減刺眼；唔硬銷品牌）

天晴又乾燥，星期一朝早最易「趕住返工就唔覺」，結果行出戶外／玻璃天花商場先覺得刺眼。好多人只記帶八達通同電話，太陽眼鏡反而留喺屋企。

點解今日特別要講？（根據今日天文台公開資料，只適用於 10月26日）
1️⃣ 今日大致天晴及乾燥；吹和緩東至東北風；氣溫約 26–30°C
2️⃣ 東至東北風 4 級；相對濕度約 50–90%；顯著降雨概率低
3️⃣ 早上將軍澳約 28°C；天文台約 27°C、相對濕度約 60%（約 09:00）；京士柏紫外線指數清晨偏低，日間會升
4️⃣ 現時無特別天氣警告；展望未來一兩日風勢較大，部分時間有陽光

🕶 康城小貼士（生活經驗分享）
• 出門袋裡放副太陽眼鏡，戶外短行同商場玻璃天花都有用；唔使追高價品牌
• 乾燥天：補水照舊；天晴日正午少喺無遮陰位企耐
• 展望未來一兩日風勢較大，短行夠用，海旁企穩少影相貼欄
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日出門有冇戴太陽眼鏡？留言：A 成日戴／B 刺眼先知戴／C 留喺屋企先醒 🙋

想知商戶試投／露出位（自助）：
https://hujhkukkyjkuy.github.io/lohas-life-forum/#/rates

#今日問題 #太陽眼鏡 #天晴乾燥 #返工短行 #康城站 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`🕶`,likes:0,commentsCount:0,createdAt:`2026-10-26T09:55:00+08:00`,tags:[`今日問題`,`太陽眼鏡`,`天晴乾燥`,`返工`,`康城`],coverEmoji:`🕶`,gradient:`linear-gradient(135deg, #f0f9ff, #e0f2fe)`,disclaimer:`非廣告；天氣以香港天文台當日公布為準，只適用於 2026年10月26日。提醒僅供參考，請自行判斷。`},{id:`p87`,title:`今日問題｜星期日天晴乾燥，朝早涼日間熱，行康城海旁有一樣嘢好多人唔記得帶？🧥`,body:`❓今日問題：10月25日（日）天文台話天晴乾燥。日間最高氣溫約31度；吹和緩北至東北風。黃色火災危險警告生效。朝早將軍澳大約得廿一度，日間會升到約三十一度——出街行康城海旁／屋苑外，有一樣嘢好多人唔記得帶，你估係咩？

✅ 答案：薄外套（朝早涼、日間熱；脫咗可以紮袋／掛手臂，唔硬銷品牌）

天晴又乾燥，週末朝早最易「覺得凍就唔想出」，到中午又熱到想脫。好多人只記帶電話同鎖匙，薄外套反而留喺屋企——或者出門著住，返程又唔知點孭。

點解今日特別要講？（根據今日天文台公開資料，只適用於 10月25日）
1️⃣ 今日天晴乾燥；日間最高約 31°C；吹和緩北至東北風；氣溫約 24–31°C
2️⃣ 北至東北風 3 至 4 級；相對濕度約 50–75%；顯著降雨概率低
3️⃣ 早上將軍澳約 21°C；天文台約 25°C、相對濕度約 64%（約 07:00）
4️⃣ 黃色火災危險警告生效（06:00 起）；展望明日大致天晴；隨後一兩日風勢較大，雲量逐漸增多

🧥 康城小貼士（生活經驗分享）
• 朝早出門帶件薄外套／薄衛衣，日間熱就脫；紮喺袋／掛手臂都得
• 乾燥天：海旁短行夠用；黃色火災危險警告日，山火風險頗高，唔使行入乾草斜坡
• 萬聖節氣氛漸濃，夜晚影南瓜燈先出，日間溫差都要顧
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日出門有冇帶薄外套？留言：A 成日帶／B 凍到先知帶／C 留喺屋企先醒 🙋

想知商戶試投／露出位（自助）：
https://hujhkukkyjkuy.github.io/lohas-life-forum/#/rates

#今日問題 #薄外套 #天晴乾燥 #日夜溫差 #黃色火災危險警告 #康城海旁 #LOHASPark #將軍澳`,category:`休闲海旁`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`🧥`,likes:0,commentsCount:0,createdAt:`2026-10-25T08:05:00+08:00`,tags:[`今日問題`,`薄外套`,`天晴乾燥`,`日夜溫差`,`康城`],coverEmoji:`🧥`,gradient:`linear-gradient(135deg, #eff6ff, #dbeafe)`,disclaimer:`非廣告；天氣以香港天文台當日公布為準，只適用於 2026年10月25日。提醒僅供參考，請自行判斷。唔炒熱帶氣旋路徑。`},{id:`p86`,title:`今日問題｜星期六天晴、日間炎熱及非常乾燥，週末行康城海旁有一樣嘢好多人唔記得搽？☀️`,body:`❓今日問題：10月24日（六）天文台話天晴。日間炎熱及非常乾燥，市區最高氣溫約32度，新界再高兩三度；吹和緩偏北風，離岸風勢間中清勁，初時高地達強風程度。紅色火災危險警告生效。週末行康城海旁／屋苑外，有一樣嘢好多人唔記得搽，你估係咩？

✅ 答案：防曬（臉同手臂／小腿都得；唔硬銷品牌）

天晴又非常乾燥，週末短行海旁最易「覺得只係出去一陣」——結果晒到先驚。好多人只記帶電話同水，防曬反而留喺屋企。

點解今日特別要講？（根據今日天文台公開資料，只適用於 10月24日）
1️⃣ 今日天晴；日間炎熱及非常乾燥；市區最高約 32°C，新界再高兩三度；氣溫約 25–32°C
2️⃣ 北風 4 級，離岸間中 5 級，初時高地達 6 級；相對濕度約 35–70%；顯著降雨概率低
3️⃣ 早上將軍澳約 25°C；天文台約 26°C、相對濕度約 57%；京士柏紫外線指數清晨偏低，日間會升（約 08:00）
4️⃣ 紅色火災危險警告生效；展望明日大致天晴及乾燥，日夜溫差仍然較大

☀️ 康城小貼士（生活經驗分享）
• 出門前薄薄搽一層臉同手臂；短行都當有用，唔使追高價品牌
• 非常乾燥日：補水＋防曬一齊帶；正午少喺無遮陰位企耐
• 紅色火災危險警告日，山火風險高，海邊短行夠用，唔使行入乾草斜坡
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日出門有冇搽防曬？留言：A 成日搽／B 晒到先知搽／C 留喺屋企先醒 🙋

想知商戶試投／露出位（自助）：
https://hujhkukkyjkuy.github.io/lohas-life-forum/#/rates

#今日問題 #防曬 #非常乾燥 #週末 #紅色火災危險警告 #康城海旁 #LOHASPark #將軍澳`,category:`休闲海旁`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`☀️`,likes:0,commentsCount:0,createdAt:`2026-10-24T08:45:00+08:00`,tags:[`今日問題`,`防曬`,`非常乾燥`,`週末`,`康城`],coverEmoji:`☀️`,gradient:`linear-gradient(135deg, #fff7ed, #ffedd5)`,disclaimer:`非廣告；天氣以香港天文台當日公布為準，只適用於 2026年10月24日。提醒僅供參考，請自行判斷。唔炒熱帶氣旋路徑。`},{id:`p85`,title:`今日問題｜星期五陽光充沛、下午非常乾燥，行康城海旁短行，袋裡有一樣嘢好多人唔記得帶？💧`,body:`❓今日問題：10月23日（五）天文台話陽光充沛，下午炎熱及非常乾燥；吹和緩至清勁北至西北風，離岸及高地吹強風；海有湧浪。強烈季候風信號同紅色火災危險警告生效。行康城海旁短行一陣，袋裡有一樣嘢好多人唔記得帶，你估係咩？

✅ 答案：水樽（凍水／電解質飲都得）

天晴又非常乾燥，短行海旁一陣最易「唔覺得口渴但已經缺水」。好多人只記帶電話同鎖匙，水樽反而留喺屋企。

點解今日特別要講？（根據今日天文台公開資料，只適用於 10月23日）
1️⃣ 今日陽光充沛；下午炎熱及非常乾燥；海有湧浪；氣溫約 24–31°C
2️⃣ 北至西北風 4 至 5 級，離岸及高地 6 級；相對濕度約 35–75%；顯著降雨概率低
3️⃣ 早上將軍澳約 26°C；天文台約 25°C、相對濕度約 59%；京士柏紫外線指數約 2（低）（約 09:46）
4️⃣ 強烈季候風信號生效（09:45 起）；紅色火災危險警告生效（06:00 起）；展望未來一兩日天晴及非常乾燥，部分地區酷熱，日夜溫差頗大

💧 康城小貼士（生活經驗分享）
• 細支水樽／凍水放袋，短行都記得啜兩口；電解質飲都得，唔使追品牌
• 非常乾燥日：正午少喺無遮陰位企耐；海旁有湧浪／風勁就企穩少影相貼欄
• 強烈季候風日離岸風勢較大，短行夠用，唔使硬撐長走
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日袋入面有冇水樽？留言：A 成日帶／B 乾到先知帶／C 留喺屋企先醒 🙋

想知商戶試投／露出位（自助）：
https://hujhkukkyjkuy.github.io/lohas-life-forum/#/rates

#今日問題 #水樽 #非常乾燥 #強烈季候風 #紅色火災危險警告 #康城海旁 #LOHASPark #將軍澳`,category:`休闲海旁`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`💧`,likes:0,commentsCount:0,createdAt:`2026-10-23T10:05:00+08:00`,tags:[`今日問題`,`水樽`,`非常乾燥`,`休闲海旁`,`康城`],coverEmoji:`💧`,gradient:`linear-gradient(135deg, #ecfeff, #cffafe)`,disclaimer:`非廣告；天氣以香港天文台當日公布為準，只適用於 2026年10月23日。提醒僅供參考，請自行判斷。唔炒熱帶氣旋路徑。`},{id:`p84`,title:`今日問題｜星期四天氣炎熱及乾燥，行康城／入商場後皮膚乾崩，袋裡有一樣嘢好多人唔記得帶？🧴`,body:`❓今日問題：10月22日（四）天文台話大致天晴及乾燥，日間天氣炎熱；市區最高約 32°C，新界再高一兩度；吹和緩北至東北風，初時離岸及高地風勢清勁。行去康城站／商場一陣，皮膚乾崩，袋裡有一樣嘢好多人唔記得帶，你估係咩？

✅ 答案：潤膚霜（細支／旅行裝潤膚乳都得）

東北季候風乾燥，日間熱完入冷氣，手臂同小腿最易「乾到想抓」。好多人只記帶水同電話，潤膚反而留喺屋企。

點解今日特別要講？（根據今日天文台公開資料，只適用於 10月22日）
1️⃣ 今日大致天晴及乾燥，日間天氣炎熱；市區最高約 32°C，新界再高一兩度
2️⃣ 北至東北風 3 至 4 級，初時離岸及高地 5 級；相對濕度約 50–85%；顯著降雨概率低
3️⃣ 早上將軍澳約 26°C；天文台約 27°C、相對濕度約 66%（09:00）
4️⃣ 擷取時冇生效特別天氣警告；展望本週餘下至下週初大致天晴，日夜溫差較大；明日及星期六日間非常乾燥，部分地區酷熱

🧴 康城小貼士（生活經驗分享）
• 細支潤膚放袋，出閘／入商場冷氣後抹下手臂小腿就夠
• 乾燥風日：短行都補水；正午少喺無遮陰位企耐
• 放工海旁稍涼可加薄外套；垃圾帶走
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日袋入面有冇潤膚？留言：A 成日帶／B 乾到先知帶／C 留喺屋企先醒 🙋

想知商戶試投／露出位（自助）：
https://hujhkukkyjkuy.github.io/lohas-life-forum/#/rates

#今日問題 #潤膚 #乾燥天氣 #東北季候風 #康城生活 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`🧴`,likes:0,commentsCount:0,createdAt:`2026-10-22T10:05:00+08:00`,tags:[`今日問題`,`潤膚`,`乾燥天氣`,`生活`,`康城`],coverEmoji:`🧴`,gradient:`linear-gradient(135deg, #fdf4ff, #fae8ff)`,disclaimer:`非廣告；天氣以香港天文台當日公布為準，只適用於 2026年10月22日。提醒僅供參考，請自行判斷。唔炒熱帶氣旋路徑。`},{id:`p83`,title:`今日問題｜星期三酷熱天氣警告生效，返工袋有一樣嘢好多人唔記得帶？☂️`,body:`❓今日問題：10月21日（三）天文台話大致天晴；早上能見度較低；日間乾燥，市區最高約 33°C，新界再高兩三度，部分地區極端酷熱；吹微風，稍後轉吹和緩東北風，局部地區有驟雨。酷熱天氣警告生效。返工袋有一樣嘢好多人唔記得帶，你估係咩？

✅ 答案：折傘（細柄／袋裝摺疊傘都得）

日間極熱，朝早未必落雨，好多人覺得「唔使帶傘」——但稍後東北風轉清，局部驟雨可以嚟得快。出閘返工／放工行一段，最易冇遮擋。

點解今日特別要講？（根據今日天文台公開資料，只適用於 10月21日）
1️⃣ 今日大致天晴；早上能見度較低；日間乾燥及酷熱；市區最高約 33°C，新界再高兩三度，部分地區極端酷熱
2️⃣ 微風，稍後東北風 3 至 4 級；相對濕度約 55–90%；顯著降雨概率低；稍後局部地區有驟雨
3️⃣ 早上將軍澳約 24°C；天文台約 27°C、相對濕度約 89%（07:00）
4️⃣ 酷熱天氣警告生效（06:45 起）；展望本週餘下時間大致天晴，日間仍然炎熱及乾燥

☂️ 康城小貼士（生活經驗分享）
• 折傘收細放袋，唔阻手
• 酷熱警告日：短行＋補水；正午少喺無遮陰位企耐
• 初時能見度偏低：行路／踩車放慢，唔好貼欄影相
• 海旁短行可加薄外套；有驟雨預報就預留折返時間，垃圾帶走
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日袋入面有冇折傘？留言：A 成日帶／B 聽天氣先知帶／C 唔記得，淋過先醒 🙋

想知商戶試投／露出位（自助）：
https://hujhkukkyjkuy.github.io/lohas-life-forum/#/rates

#今日問題 #折傘 #酷熱天氣警告 #東北季候風 #康城生活 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`☂️`,likes:0,commentsCount:0,createdAt:`2026-10-21T08:05:00+08:00`,tags:[`今日問題`,`折傘`,`酷熱天氣警告`,`生活`,`康城`],coverEmoji:`☂️`,gradient:`linear-gradient(135deg, #eff6ff, #dbeafe)`,disclaimer:`非廣告；天氣以香港天文台當日公布為準，只適用於 2026年10月21日。提醒僅供參考，請自行判斷。唔炒熱帶氣旋路徑。`},{id:`p82`,title:`今日問題｜星期二天晴炎熱，康城午市一人食想少出汗，定口味第一步應該喺邊度做？🥗`,body:`❓今日問題：10月20日（二）天文台話天晴，日間乾燥及炎熱；氣溫約 27–32°C，吹輕微至和緩東風。康城／The LOHAS 午市一人食，想少出汗，定口味嘅第一步應該喺邊度做？

✅ 答案：先喺商場冷氣位定口味，再郁腳（唔好未想清楚就出門口晒住行）

午休短又熱，最易「一出閘就焗到食乜都煩」。站內／商場有冷氣，出咗門口嗰截行人徑最易焗汗；未定粉面／輕食／簡餐就亂行，行多兩轉只會更熱。

點解今日特別要講？（根據今日天文台公開資料，只適用於 10月20日）
1️⃣ 今日天晴；日間乾燥及炎熱；市區最高約 32°C，新界再高一兩度；氣溫約 27–32°C
2️⃣ 吹輕微至和緩東風（九天天氣預報：東風 2 至 3 級）；相對濕度約 60–85%；顯著降雨概率低
3️⃣ 早上將軍澳約 29°C；天文台約 28°C、相對濕度約 78%（09:02）
4️⃣ 擷取時冇生效特別天氣警告；展望本週大致天晴及乾燥，星期三日間酷熱

🥗 康城小貼士（生活經驗分享；唔點名推某間店）
• 先喺冷氣走廊／中庭睇完方向，再行去目標區
• 優先商場內食完再出；要外帶就選近閘／近屋企方向，少晒嗰截
• 一人位：吧台、窗邊、靠牆細枱；大枱可禮貌問可唔可以坐
• 熱天飲品先行；菜單同營業以當日現場為準
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日午市係邊種？留言：A 冷氣位先定／B 出閘先再諗／C 外帶返屋企 🙋

想知商戶試投／露出位（自助）：
https://hujhkukkyjkuy.github.io/lohas-life-forum/#/rates

#今日問題 #一人午餐 #炎熱午市 #康城生活 #TheLOHAS #LOHASPark #將軍澳`,category:`饮食`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`🥗`,likes:0,commentsCount:0,createdAt:`2026-10-20T08:05:00+08:00`,tags:[`今日問題`,`一人午餐`,`炎熱午市`,`飲食`,`康城`],coverEmoji:`🥗`,gradient:`linear-gradient(135deg, #ecfdf5, #d1fae5)`,disclaimer:`非廣告；店名／價目／營業以現場為準。天氣以香港天文台當日公布為準，只適用於 2026年10月20日。提醒僅供參考，請自行判斷。`},{id:`p81`,title:`今日問題｜星期一陽光充沛日間炎熱，由康城站行去商場／屋苑，有一樣嘢好多人唔記得戴？🧢`,body:`❓今日問題：10月19日（一）天文台話陽光充沛，天氣乾燥及炎熱；氣溫約 27–32°C，吹輕微至和緩偏東風。由港鐵康城站行去 The LOHAS／屋苑，有一樣嘢好多人唔記得戴，你估係咩？

✅ 答案：遮陽帽（鴨舌帽／闊邊帽都得）

天晴又熱，站內有冷氣，出閘行幾分鐘就覺得頭頂猛。短短一段行人徑／商場出入口，最易覺得「唔使戴」——結果曬到頭熱、再入冷氣更易唔舒服。

點解今日特別要講？（根據今日天文台公開資料，只適用於 10月19日）
1️⃣ 今日陽光充沛，天氣乾燥及炎熱；氣溫約 27–32°C；相對濕度約 60–85%
2️⃣ 輕微至和緩偏東風（九天天氣預報：東風 2 至 3 級）；顯著降雨概率低
3️⃣ 早上將軍澳約 29°C；天文台約 28°C（日間會再升溫）
4️⃣ 黃色火災危險警告生效（06:00 起）；隨後數日大致天晴及乾燥，星期三日間酷熱

🧢 康城小貼士（生活經驗分享）
• 帽可以摺低放袋，出閘先戴
• 炎熱日短行都要補水；唔好喺無遮陰位企耐
• 返屋企先沖涼／抹汗，再猛吹冷氣
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你返工放工有冇「出閘先覺得要戴帽」？留言：A 成日戴／B 出閘先戴／C 唔記得，曬過先醒 🙋

想知商戶試投／露出位（自助）：
https://hujhkukkyjkuy.github.io/lohas-life-forum/#/rates

#今日問題 #康城生活 #遮陽帽 #炎熱 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`🧢`,likes:0,commentsCount:0,createdAt:`2026-10-19T08:05:00+08:00`,tags:[`今日問題`,`遮陽帽`,`炎熱`,`生活`,`康城站`],coverEmoji:`🧢`,gradient:`linear-gradient(135deg, #fff7ed, #fef3c7)`,disclaimer:`非廣告；天氣以香港天文台當日公布為準，只適用於 2026年10月19日。提醒僅供參考，請自行判斷。`},{id:`p80`,title:`重陽當日｜康城海旁日落半小時最舒服點行？🌅`,body:`想吹海風又唔想晒到懵？整理一個「半小時剛好」嘅海旁節奏畀街坊參考。

📅 今日（10月18日，日・重陽）天文台公開資料摘要：大致多雲；早上有一兩陣微雨；日間部分時間有陽光及乾燥；氣溫約 27–31°C；東風 4 至 5 級，初時高地間中 6 級；相對濕度約 60–85%；顯著降雨概率低。上午將軍澳約 28°C；天文台約 28°C、相對濕度約 78%。擷取時冇生效特別天氣警告。今日日落約 17:56。

🌅 時段建議
1️⃣ 日落前 20–40 分鐘出發（大約 17:15–17:40），光線暖、人流相對鬆
2️⃣ 東風仍偏清勁時帶薄外套；朝早有微雨預報就折傘入袋
3️⃣ 坐石壆影相可以，垃圾帶走，行人優先

📍 路線示意（公開行人徑）
康城站／商場出海旁方向 → 沿行人徑慢行 → 找個空位坐低睇海 → 原路折返

💬 留言
你哋鍾意日落前定晚飯後再行？歡迎留言（唔好公開私人住址）。

想知商戶試投／露出位（自助）：
https://hujhkukkyjkuy.github.io/lohas-life-forum/#/rates

#康城海旁 #日落 #重陽 #LOHASPark #散步 #將軍澳`,category:`休闲海旁`,style:`xiaohongshu`,author:`康城生活圈編輯`,authorAvatar:`🌅`,likes:0,commentsCount:0,createdAt:`2026-10-18T08:05:00+08:00`,tags:[`海旁`,`日落`,`重陽`,`散步`,`休闲海旁`],coverEmoji:`🌅`,gradient:`linear-gradient(135deg, #fff7ed, #ffedd5)`,disclaimer:`非廣告；天氣以香港天文台當日公布為準，只適用於 2026年10月18日。路線為公開行人徑示意，請自行判斷安全。`},{id:`p79`,title:`今日問題｜星期六大致多雲日間有陽光，晚上可有微雨，行商場／海旁袋裡有一樣嘢好多人唔記得帶？☔️`,body:`❓今日問題：10月17日（六）天文台話大致多雲，日間部分時間有陽光，最高氣溫約 30°C；晚上有一兩陣微雨。吹和緩至清勁東風，初時離岸及高地間中吹強風。週末行 The LOHAS／海旁，袋裡有一樣嘢好多人唔記得帶，你估係咩？

✅ 答案：折疊傘（或者輕便雨衣）

日間睇落似無雨，週末出街最易覺得「唔使帶」——返程或者入夜忽然落一兩陣，就喺站口／商場出面企定等雨停。

點解今日特別要講？（根據今日天文台公開資料，只適用於 10月17日）
1️⃣ 今日大致多雲，日間部分時間有陽光；氣溫約 27–30°C；相對濕度約 70–90%
2️⃣ 東風 4 至 5 級，初時離岸及高地間中 6 級；晚上有一兩陣微雨；顯著降雨概率低
3️⃣ 上午將軍澳約 26°C；天文台約 27°C、相對濕度約 77%
4️⃣ 擷取時冇生效特別天氣警告；明日（重陽）早上大致多雲有一兩陣微雨，稍後漸轉天晴乾燥

☔️ 康城小貼士（生活經驗分享）
• 折傘入袋／袋側袋，唔使佔手
• 東風間中清勁，開傘留意行人同玻璃欄
• 微雨過後海旁石壆／行人徑可能滑，放慢腳步
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你週末出街有冇「唔帶傘就中伏」？留言：A 折傘隨身／B 靠買即棄／C 唔記得，淋過先醒 🙋

想知商户试投／露出位（自助）：
https://hujhkukkyjkuy.github.io/lohas-life-forum/#/rates

#今日問題 #康城生活 #折傘 #週末 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`☔️`,likes:0,commentsCount:0,createdAt:`2026-10-17T08:05:00+08:00`,tags:[`今日問題`,`折傘`,`週末`,`驟雨`,`生活`],coverEmoji:`☔️`,gradient:`linear-gradient(135deg, #eff6ff, #ecfeff)`,disclaimer:`非广告；天气以香港天文台当日公布为准，只适用于 2026年10月17日。提醒仅供参考，请自行判断。`},{id:`p78`,title:`今日問題｜星期五東風仲清勁，晾衫同窗边有一樣嘢好多人唔記得做？🧺`,body:`❓今日問題：10月16日（五）天文台話部分時間有陽光，氣溫約 26–30°C；東風 4 級、間中 5 級，晚上可有一兩陣微雨。晾衫同窗边有一樣嘢好多人唔記得做，你估係咩？

✅ 答案：夾實衣架（薄外套／抹布呢類輕嘢），同埋收一收窗台瓶罐／細盆栽——東風一清勁最易「飛走／跌落」。

點解今日特別要講？（根據今日天文台公開資料，只適用於 10月16日）
1️⃣ 今日部分時間有陽光；氣溫約 26–30°C；相對濕度約 65–85%
2️⃣ 東風 4 級、間中 5 級；晚上可有一兩陣微雨；顯著降雨概率低
3️⃣ 擷取時冇生效特別天氣警告；翌日有一兩陣雨；重陽初時雲量較多，稍後至下週初漸轉天晴乾燥

🧺 康城小貼士（生活經驗分享）
• 衣架夾實；風大就收半出或者拎入嚟
• 花盆、鞋架、紙皮箱：靠欄河／窗邊嘅搬入或者壓實
• 窗台擺設唔好靠外沿；開窗留一條縫都得
• 見到鄰居有鬆脫物件，友善提醒一句
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你家晾衫有冇「風一嚟就飛」？留言：A 夾實先晾／B 風大就收／C 中過伏先醒 🙋

想知商戶試投／露出位（自助）：
https://hujhkukkyjkuy.github.io/lohas-life-forum/#/rates

#今日問題 #康城生活 #晾衫 #東風 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`🧺`,likes:0,commentsCount:0,createdAt:`2026-10-16T08:05:00+08:00`,tags:[`今日問題`,`晾衫`,`東風`,`窗邊`,`生活`],coverEmoji:`🧺`,gradient:`linear-gradient(135deg, #ecfdf5, #d1fae5)`,disclaimer:`非廣告；天氣以香港天文台當日公布為準，只適用於 2026年10月16日。生活經驗分享，高空物件安全請按屋苑規定。`},{id:`p77`,title:`今日問題｜星期四部分時間有陽光最高約31度，行康城商場同海旁，袋裡有一樣嘢好多人唔記得帶？💧`,body:`❓今日問題：10月15日（四）天文台話部分時間有陽光，日間最高氣溫約 31°C。吹和緩至清勁東風，初時離岸及高地間中吹強風。返工入商場、放工行海旁，袋裡有一樣嘢好多人唔記得帶，你估係咩？

✅ 答案：水壺（或者樽裝水）！
31 度加部分陽光，行康城站／商場／海旁一段路就容易口渴；東風清勁唔等於唔熱。

點解今日特別要講？（根據今日天文台公開資料，只適用於 10月15日）
1️⃣ 今日部分時間有陽光；氣溫約 27–31°C；相對濕度約 65–85%
2️⃣ 東風 4 至 5 級，初時離岸及高地間中 6 級；顯著降雨概率低
3️⃣ 上午將軍澳約 27°C；天文台相對濕度約 73%
4️⃣ 擷取時冇生效特別天氣警告；明日短暫陽光，星期六雲量較多及可有一兩陣雨

💧 康城小貼士（生活經驗分享）
• 出門前裝半樽至一樽水，返工／放學袋裡有就唔使临时買
• 行海旁風大會口乾，坐低休息先飲一兩口
• 唔好一次灌太多；慢慢補水
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日袋裡有冇水壺？留言：A 有，隨身／B 唔記得，靠買／C 唔使，返屋企先飲 🙋

#今日問題 #康城生活 #水壺 #補水 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`💧`,likes:0,commentsCount:0,createdAt:`2026-10-15T10:05:00+08:00`,tags:[`今日問題`,`水壺`,`補水`,`生活`,`康城`],coverEmoji:`💧`,gradient:`linear-gradient(135deg, #ecfeff, #e0f2fe)`,disclaimer:`天氣以香港天文台為準，只適用於 2026年10月15日。生活貼士整理，唔係醫療意見。`},{id:`p76`,title:`今日問題｜星期三東風轉清勁，海旁散步有一樣嘢好多人唔記得帶？🌬️`,body:`❓今日問題：10月14日（三）天文台話大致多雲，初時有一兩陣雨，部分地區能見度較低；下午短暫時間有陽光，最高氣溫約 31°C。吹和緩東風，離岸風勢間中清勁。行康城海旁／散步，有一樣嘢好多人唔記得帶，你估係咩？

✅ 答案：薄外套（或者小外套）！
東風轉清勁、離岸間中 5 級，傍晚海旁會涼啲；初時有微雨，順手帶折疊傘更穩陣。

點解今日特別要講？（根據今日天文台公開資料，只適用於 10月14日）
1️⃣ 今日大致多雲；初時有一兩陣雨，下午短暫陽光；氣溫約 26–31°C；相對濕度約 60–90%
2️⃣ 微風 2 級漸轉東風 4 級，離岸間中 5 級；顯著降雨概率低
3️⃣ 上午將軍澳約 25°C；天文台相對濕度約 82%（朝早偏濕，日間再睇風勢）
4️⃣ 擷取時冇生效特別天氣警告；未來兩三日雲量較多，早晚仍可有微雨

🌬️ 海旁小貼士（生活經驗分享）
• 薄外套／小外套：風轉清勁，坐低休息會覺得涼
• 初時微雨：折疊傘放袋，唔使太大陣仗
• 垃圾帶走；風大紙屑同膠袋更容易飛
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日出海旁有冇帶薄外套？留言：A 有，隨身／B 唔記得，靠買／C 唔使，行完就返 🙋

#今日問題 #康城生活 #海旁 #薄外套 #東風 #LOHASPark #將軍澳`,category:`休闲海旁`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`🌬️`,likes:0,commentsCount:0,createdAt:`2026-10-14T10:05:00+08:00`,tags:[`今日問題`,`薄外套`,`海旁`,`東風`,`休闲海旁`],coverEmoji:`🌬️`,gradient:`linear-gradient(135deg, #e0f2fe, #c7d2fe)`,disclaimer:`天氣以香港天文台為準，只適用於 2026年10月14日。生活貼士整理，唔係醫療意見。`},{id:`p75`,title:`今日問題｜星期二天晴乾燥炎熱，入商場冷氣後嘴唇乾崩，有一樣嘢袋裡好多人唔記得帶？💄`,body:`❓今日問題：10月13日（二）天文台話陽光充沛、日間乾燥及炎熱，市區最高氣溫約 32°C，新界再高一兩度。返工入商場冷氣一陣，嘴唇乾到想舔——有一樣嘢好多人袋裡唔記得帶，你估係咩？

✅ 答案：潤唇膏（或者凡士林小支）！
乾燥加冷氣會令嘴唇失水；舔唇只會更乾。

點解今日特別要講？（根據今日天文台公開資料，只適用於 10月13日）
1️⃣ 今日陽光充沛，日間乾燥及炎熱；氣溫約 26–32°C；相對濕度約 55–85%
2️⃣ 吹微風（約 2 級）；顯著降雨概率低
3️⃣ 上午將軍澳約 26°C；天文台相對濕度約 76%（朝早仍偏濕，日間會轉乾）
4️⃣ 擷取時冇生效特別天氣警告；明日大致天晴炎熱，稍後轉清勁東風及或有微雨

💄 返工小貼士（生活經驗分享）
• 袋裡放支潤唇膏，冷氣房唔好狂舔唇
• 繼續隨身帶水；口乾同唇乾好多時一齊嚟
• 新界再熱一兩度，戶外短途都要留意中暑跡象
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日有冇帶潤唇膏？留言：A 有，隨身／B 唔記得，靠買／C 唔使，飲水就算 🙋

#今日問題 #康城生活 #乾燥 #潤唇 #返工 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`💄`,likes:0,commentsCount:0,createdAt:`2026-10-13T10:05:00+08:00`,tags:[`今日問題`,`潤唇`,`乾燥`,`返工`,`生活`],coverEmoji:`💄`,gradient:`linear-gradient(135deg, #fdf2f8, #e0e7ff)`,disclaimer:`天氣以香港天文台為準，只適用於 2026年10月13日。生活貼士整理，唔係醫療意見。`},{id:`p55`,title:`今日問題｜星期一天晴乾燥，返工入商場冷氣，有一樣嘢好多人袋裡唔記得帶？💧`,body:`❓今日問題：10月12日（一）天文台話大致天晴、日間乾燥，氣溫約 27–31°C。星期一返工，由康城站行入商場冷氣，有一樣嘢好多人袋裡唔記得帶，搞到午後口乾、頭有啲暈，你估係咩？

✅ 答案：水樽（或者隨時可以補水）！
乾風日子再加上室內冷氣，身體好易唔覺意失水——唔一定好熱先先要飲水。

點解今日特別要講？（根據今日天文台公開資料，只適用於 10月12日）
1️⃣ 今日大致天晴，日間乾燥；氣溫約 27–31°C；相對濕度約 55–85%
2️⃣ 吹東風 3 至 4 級；顯著降雨概率低
3️⃣ 上午將軍澳約 27°C；天文台相對濕度約 74%（朝早仍偏濕，但日間會轉乾）
4️⃣ 擷取時冇生效特別天氣警告；明日持續天晴乾燥炎熱，可以提早養成帶水習慣

💧 返工小貼士（生活經驗分享）
• 出門袋裡放支水，冷氣房每小時都可啜兩口
• 口乾、唇乾、午後精神差，好多時係水唔夠，唔一定係「病」
• 今日日間炎熱乾燥，出街順便補水；海旁散步記得帶走垃圾
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日有冇帶水返工／返學？留言：A 有，隨身帶／B 唔記得，靠買／C 冷氣房先覺得唔使 🙋

#今日問題 #康城生活 #補水 #乾燥 #返工 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`💧`,likes:0,commentsCount:0,createdAt:`2026-10-12T10:05:00+08:00`,tags:[`今日問題`,`補水`,`乾燥`,`返工`,`生活`],coverEmoji:`💧`,gradient:`linear-gradient(135deg, #eef6f4, #b8d4ce)`,disclaimer:`天氣以香港天文台為準，只適用於 2026年10月12日。生活貼士整理，唔係醫療意見。`},{id:`p54c`,title:`今日問題｜星期日商場半日遊，電話同親子都要用，有一樣嘢好多人唔記得帶？🔌`,body:`❓今日問題：10月11日（日）天文台話天晴乾燥炎熱，約 26–31°C。星期日親子行 The LOHAS 半日，電話導航、影相、支付都要用，有一樣嘢好多人唔記得帶，你估係咩？

✅ 答案：充電線（或者尿袋）！商場坐低食嘢時補電，唔會半日遊中段低電。

點解今日特別要講？（根據當日天文台公開天氣整理，只適用於 10月11日）
1️⃣ 天晴乾燥炎熱，最高約 31°C；吹和緩東至東北風
2️⃣ 週末商場人多，電話用量高（影相、支付、聯絡）
3️⃣ 乾燥日子唔好只顧玩，都要記得補水同休息
📌 當日概況：天晴乾燥炎熱，約 26–31°C

💡 小貼士（生活經驗分享）
• 短充電線放袋，食嘢時補電
• 親子行程預留休息位，唔好排程太密
• 日間炎熱可先商場後短行海旁
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日有冇做到？留言分享你嘅選擇啦 🙋

#今日問題 #康城生活 #今日問題 #充電線 #商場 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`🔌`,likes:0,commentsCount:0,createdAt:`2026-10-11T10:05:00+08:00`,tags:[`今日問題`,`今日問題`,`充電線`,`商場`,`親子`],coverEmoji:`🔌`,gradient:`linear-gradient(135deg, #e0e7ff, #a5b4fc)`,disclaimer:`天氣以香港天文台為準，只適用於 2026年10月11日。生活貼士整理，唔係醫療意見。`},{id:`p54b`,title:`今日問題｜天晴乾燥週末行海旁，晚上返屋企有一樣嘢好多人唔記得帶？🧥`,body:`❓今日問題：10月10日（六）天文台話大致天晴、日間乾燥炎熱，市區約 26–31°C，吹和緩東至東北風。週末行康城海旁，日夜溫差大，有一樣嘢好多人唔記得帶，你估係咩？

✅ 答案：薄外套！日間熱，日落後海旁風涼，冇外套就易凍。

點解今日特別要講？（根據當日天文台公開天氣整理，只適用於 10月10日）
1️⃣ 大致天晴，日間乾燥炎熱，最高約 31°C
2️⃣ 吹和緩東至東北風；相對濕度午後可低至約 50%
3️⃣ 內陸日夜溫差頗大，海旁傍晚更涼
📌 當日概況：大致天晴，日間乾燥炎熱，約 26–31°C

💡 小貼士（生活經驗分享）
• 出門袋裡塞件薄外套，日落前後著上
• 短行都記得補水；垃圾帶走
• 風大時帽同外套要穿穩
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日有冇做到？留言分享你嘅選擇啦 🙋

#今日問題 #康城生活 #今日問題 #薄外套 #海旁 #LOHASPark #將軍澳`,category:`休闲海旁`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`🧥`,likes:0,commentsCount:0,createdAt:`2026-10-10T10:05:00+08:00`,tags:[`今日問題`,`今日問題`,`薄外套`,`海旁`,`週末`],coverEmoji:`🧥`,gradient:`linear-gradient(135deg, #ffedd5, #7dd3fc)`,disclaimer:`天氣以香港天文台為準，只適用於 2026年10月10日。生活貼士整理，唔係醫療意見。`},{id:`p54`,title:`今日問題｜天晴乾燥紫外線高，行康城海旁有一樣嘢好多人都唔記得帶？☀️`,body:`❓今日問題：10月9日（五）天文台話大致天晴、天氣乾燥，吹東至東北風。京士柏紫外線指數去到 6（高）。行康城海旁／出街散步，有一樣嘢好多人都唔記得帶，你估係咩？

✅ 答案：防曬！（面霜、乳液或噴霧都得；戴帽／遮陽傘都有幫助）
十月唔等於唔使防曬——天晴乾燥、紫外線高，皮膚一樣會曬傷同變乾。

點解今日特別要講？（根據今日天文台公開資料，只適用於 10月9日）
1️⃣ 今日大致天晴乾燥，氣溫約 26–30°C
2️⃣ 京士柏過去一小時紫外線指數 6（高）
3️⃣ 吹東至東北風 4 至 5 級，初時離岸間中 6 級；相對濕度約 55–80%，乾風加速皮膚失水
4️⃣ 天文台話明日至下週中期持續天晴乾燥，週末想出海旁更要提早準備

🧴 海旁小貼士（生活經驗分享）
• 出門前 15–20 分鐘搽防曬，鼻樑、耳仔、後頸都要
• 帶水補水；乾風日子嘴唇容易裂，可搽潤唇膏
• 風大可帶件薄外套；垃圾帶走
• 冇生效警告，但天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日出街有冇搽防曬？留言：A 有，習慣咗／B 唔記得，下次先／C 戴帽就算 🙋

#今日問題 #康城生活 #防曬 #紫外線 #海旁 #LOHASPark #將軍澳`,category:`休闲海旁`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`☀️`,likes:0,commentsCount:0,createdAt:`2026-10-09T10:05:00+08:00`,tags:[`今日問題`,`紫外線`,`防曬`,`海旁`,`乾燥`],coverEmoji:`☀️`,gradient:`linear-gradient(135deg, #fff7ed, #a8d5d0)`,disclaimer:`天氣以香港天文台為準，只適用於 2026年10月9日。生活貼士整理，唔係醫療意見。`},{id:`p53`,title:`今日問題｜天氣乾燥小朋友流鼻血，應該擰高頭定擰低頭？👃`,body:`❓今日問題：10月8日（四）天文台話日間乾燥，又吹清勁東北風。呢種天氣鼻腔容易乾，間中有小朋友（甚至大人）會流鼻血。咁啱流鼻血，應該擰高頭定擰低頭？

✅ 答案：擰低少少頭，唔好擰高頭！
坐低，身體微微向前傾，用手指捏住鼻翼（鼻子軟嗰部分）大約 10 分鐘，用口呼吸。流落口嘅血吐出嚟，唔好吞。

點解唔好擰高頭？
擰高頭會令血倒流入喉嚨，可能嗆親、作嘔，亦睇唔到其實流咗幾多。

🩹 幾時要睇醫生？（一般急救常識，唔係醫療意見）
• 捏住 20 分鐘都仲流緊
• 撞親頭或者面之後流鼻血
• 流好多、頭暈，或者成日流鼻血
有疑問請搵醫生或者打 999。

🌬️ 今日點解特別要講？（根據今日天文台公開資料，只適用於 10月8日）
1️⃣ 天文台預測今日部分時間有陽光，日間乾燥，相對濕度約 50–75%
2️⃣ 吹東至東北風 4 至 5 級，初時離岸及高地間中 6 級，風大鼻腔更易乾
3️⃣ 氣溫約 26–30°C；天文台話本週餘下時間至下週中期持續天晴乾燥、氣溫回升

🏠 屋企小貼士（生活經驗分享）
• 飲多啲水，小朋友放學記得補水
• 室內可以開加濕機，或者放一盆水
• 提小朋友唔好挖鼻，指甲剪短啲
• 海旁風大，帶件薄外套；今日日落約 18:05

天氣以天文台即時公布為準：https://www.hko.gov.hk

你屋企小朋友呢排有冇流鼻血？留言話我知：A 有，好乾／B 冇，飲好多水／C 大人先係 🙋

#今日問題 #康城生活 #乾燥天氣 #流鼻血 #親子 #LOHASPark #將軍澳`,category:`医疗`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`👃`,likes:0,commentsCount:0,createdAt:`2026-10-08T10:05:00+08:00`,tags:[`今日問題`,`乾燥`,`流鼻血`,`親子`,`健康`],coverEmoji:`👃`,gradient:`linear-gradient(135deg, #eef5ef, #bcd9d2)`,disclaimer:`天氣以香港天文台為準，只適用於 2026年10月8日。一般急救常識整理，唔係醫療意見；有疑問請睇醫生。`},{id:`p52`,title:`今日問題｜紅色火災危險警告，康城附近行山有一樣嘢今日千祈唔好做？⛰️`,body:`❓今日問題：10月7日（三）天晴乾燥，好多屋友想去附近行山、海旁散步。天文台今朝發咗紅色火災危險警告，有一樣嘢今日千祈唔好做，你估係咩？

✅ 答案：唔好喺山邊、草地生火或者留低火種。燒嘢食只用郊野公園指定燒烤爐；食煙嘅朋友，煙頭要完全整熄先帶走，唔好隨手掉。

點解今日特別要講？（根據今日天文台公開資料，只適用於 10月7日）
1️⃣ 天文台今朝 07:45 發出紅色火災危險警告，即係火災危險性極高
2️⃣ 今日天晴乾燥，相對濕度最低約 40%，乾草一點火星都可能燒起
3️⃣ 今日吹北風 4 級、離岸間中 5 級，有火風一吹就散得好快

⛰️ 行山小貼士（生活經驗分享）
• 帶夠水，今日約 23–30°C，太陽猛，紫外線唔好睇少
• 垃圾全部帶走，玻璃樽、膠樽唔好留喺草叢
• 見到冒煙或者山火，即刻離開，打 999 報告
• 今日日落約 18:06，預早落山，唔好摸黑

📌 順便講：天氣咁乾燥，記得飲多啲水、搽潤唇膏。天文台話明日風勢較大，本週後期至下週初天晴乾燥、氣溫逐漸回升。

天氣以天文台即時公布為準：https://www.hko.gov.hk

你今個星期會唔會去行山？留言話我知：A 會，去附近山徑／B 去海旁散步算／C 留喺屋企 🙌

#今日問題 #康城生活 #行山 #火災危險警告 #乾燥 #LOHASPark #將軍澳`,category:`休闲海旁`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`⛰️`,likes:0,commentsCount:0,createdAt:`2026-10-07T10:05:00+08:00`,tags:[`今日問題`,`行山`,`火災危險警告`,`乾燥`,`休閒`],coverEmoji:`⛰️`,gradient:`linear-gradient(135deg, #f3ecd9, #a9c7d6)`,disclaimer:`天氣以香港天文台為準，只適用於 2026年10月7日。生活資訊整理，唔係專業意見。`},{id:`p51`,title:`今日問題｜乾燥又有風，康城屋企晾衫有一樣嘢一定要做？👕`,body:`❓今日問題：10月6日（二）又乾又有風，好多屋友趁今日洗衫晾衫。有一樣嘢今日一定要做，你估係咩？

✅ 答案：衫同衣架要夾實、晾喺窗內或者露台欄杆以內，唔好伸出窗外。

點解今日特別要講？（根據今日天文台公開資料，只適用於 10月6日）
1️⃣ 天文台預測今日吹北至東北風 4 至 5 級，康城住得高，窗邊風通常仲大過街面
2️⃣ 一件濕衫、一個衣架俾風吹落街，就係高空墮物，樓下有人行過好危險
3️⃣ 今日部分時間有陽光及乾燥，約 23–29°C，衫其實乾得快，唔使晾出窗外都得

👕 晾衫小貼士（生活經驗分享）
• 用多個衣夾，或者用有扣嘅衣架，薄衫褲最易俾風吹走
• 朝早晾，下晝乾咗就收；今日日落約 18:06，唔好留到夜晚
• 窗開細啲、用室內晾衫架，一樣通風得嚟

📌 順便講：天氣咁乾燥，記得飲多啲水，潤唇膏、潤膚膏帶身。天文台話未來一兩日風勢較大、早上稍涼，朝早出門加件薄外套。

天氣以天文台即時公布為準：https://www.hko.gov.hk

你屋企通常點晾衫？留言話我知：A 室內晾衫架／B 露台／C 乾衣機 🙌

#今日問題 #康城生活 #晾衫 #乾燥 #大風 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`👕`,likes:0,commentsCount:0,createdAt:`2026-10-06T10:05:00+08:00`,tags:[`今日問題`,`晾衫`,`乾燥`,`大風`,`生活`],coverEmoji:`👕`,gradient:`linear-gradient(135deg, #e8f1ee, #a9c7d6)`,disclaimer:`天氣以香港天文台為準，只適用於 2026年10月6日。生活資訊整理，唔係專業意見。`},{id:`p50`,title:`今日問題｜今晚稍涼，康城海旁幾點行最舒服？🌅`,body:`❓今日問題：10月5日（一）東北季候風到，今晚稍涼又乾燥，康城海旁幾點行最舒服？

✅ 答案：大約 17:30–18:30，即係日落（18:07）前後嗰個鐘。

點解係呢個時段？（根據今日天文台公開資料，只適用於 10月5日）
1️⃣ 今日約 25–31°C，部分時間有陽光；日落前太陽已經低，唔再咁曬，但仲未黑
2️⃣ 天文台話「晚上稍涼」，日落後溫度慢慢落，散步唔會一身汗
3️⃣ 吹和緩至清勁偏北風，離岸間中有強風：海旁風會大過屋苑入面，帶件薄外套或者披肩
4️⃣ 天氣乾燥：出門飲多啲水，唇膏／潤膚膏帶埋；帶小朋友或者長者行就唔好行太耐

📌 順便講：天文台預測明日（二）同星期三市區最低約 23°C，新界再低兩三度。朝早落海旁跑步或者放狗嘅屋友，記得加件衫。

天氣以天文台即時公布為準：https://www.hko.gov.hk

你通常幾點落海旁？留言話我知：A 日落前／B 日落後／C 朝早 🙌

#今日問題 #康城生活 #海旁散步 #轉涼 #日落 #LOHASPark #將軍澳`,category:`休闲海旁`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`🌅`,likes:0,commentsCount:0,createdAt:`2026-10-05T10:05:00+08:00`,tags:[`今日問題`,`海旁`,`轉涼`,`日落`,`生活`],coverEmoji:`🌅`,gradient:`linear-gradient(135deg, #f6d6a8, #7fb7b2)`,disclaimer:`天氣以香港天文台為準，只適用於 2026年10月5日。生活資訊整理，唔係活動主辦。`},{id:`p49c`,title:`今日問題｜星期日商場人多，親子食嘢最易忽略一樣節奏？🧁`,body:`❓今日問題：10月4日（日）週末尾商場人多，親子食 brunch／甜品，最易忽略一樣節奏，你估係咩？

✅ 答案：先休息再食／錯峰！即係唔好又趕又餓，小朋友情緒最易爆。

點解今日特別要講？（根據當日天文台公開天氣整理，只適用於 10月4日）
1️⃣ 星期日午市人流高，等位久
2️⃣ 前幾日有雨，人人湧入室內
3️⃣ 錯峰（早啲或晏啲）體驗好得多
📌 當日概況：多雲，仍有一兩陣驟雨機會，日間偏熱

💡 小貼士（生活經驗分享）
• 盡量 10 點前後到，避開正市高峰
• 等位時畀小朋友飲水同小食墊肚
• 食完先短行有蓋通道，再決定出唔出海旁
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日有冇做到？留言分享你嘅選擇啦 🙋

#今日問題 #康城生活 #今日問題 #親子 #brunch #LOHASPark #將軍澳`,category:`饮食`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`🧁`,likes:0,commentsCount:0,createdAt:`2026-10-04T10:05:00+08:00`,tags:[`今日問題`,`今日問題`,`親子`,`brunch`,`商場`],coverEmoji:`🧁`,gradient:`linear-gradient(135deg, #fde68a, #f9a8d4)`,disclaimer:`天氣以香港天文台為準，只適用於 2026年10月4日。生活貼士整理，唔係醫療意見。`},{id:`p49b`,title:`今日問題｜國慶後驟雨仍多，出門有一樣嘢仍然唔好漏？🌧️`,body:`❓今日問題：10月3日（六）週末仍有幾陣驟雨機會，氣溫約 27–32°C。出門去商場／短行海旁，有一樣嘢仍然唔好漏，你估係咩？

✅ 答案：摺遮！驟雨來回得快，冇遮就濕定。

點解今日特別要講？（根據當日天文台公開天氣整理，只適用於 10月3日）
1️⃣ 國慶後一兩日仍有驟雨同可能雷暴
2️⃣ 降雨概率偏高；局部雨勢較大
3️⃣ 週末行程預留彈性，轉室內都得
📌 當日概況：多雲有幾陣驟雨，局部可能有雷暴

💡 小貼士（生活經驗分享）
• 袋裡常備摺遮，濕咗回家晾
• 雷暴避免空曠海旁長留
• 商場室內 brunch／食嘢作備選
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日有冇做到？留言分享你嘅選擇啦 🙋

#今日問題 #康城生活 #今日問題 #驟雨 #摺遮 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`🌧️`,likes:0,commentsCount:0,createdAt:`2026-10-03T10:05:00+08:00`,tags:[`今日問題`,`今日問題`,`驟雨`,`摺遮`,`週末`],coverEmoji:`🌧️`,gradient:`linear-gradient(135deg, #bfdbfe, #60a5fa)`,disclaimer:`天氣以香港天文台為準，只適用於 2026年10月3日。生活貼士整理，唔係醫療意見。`},{id:`p49`,title:`驟雨雷暴預告｜康城室內食嘢避雨小貼士☕️`,body:`今日（10月2日，星期五）天文台預測：短暫時間有陽光，有幾陣驟雨；稍後部分地區驟雨較多及有雷暴。氣溫約 27–32°C，降雨概率「高」。日出 06:15、日落 18:10。暫未見特別天氣警告生效（以即時公布為準）。

outlook：週末期間仍有幾陣驟雨；下週初至中期天色較明朗，早上稍涼。

☕️ 驟雨日康城屋友點安排食嘢／避雨？（生活層，唔係餐廳推介／活動主辦）
1️⃣ 日間有陽光空檔可以短行；驟雨同雷暴時段優先留有蓋／有冷氣嘅室內食嘢、飲啡、買餸
2️⃣ 出門帶摺遮；雷暴時避免喺空曠海旁長時間逗留，改商場／屋苑有蓋通道
3️⃣ 將軍澳站／康城站出站後轉室內商場較穩陣；濕滑地面行慢啲
4️⃣ 週末仍有幾陣驟雨：Brunch／家庭食飯可以預早揀有冷氣位，戶外海旁改清晨短行或睇即時天氣再決定

天氣以天文台為準：https://www.hko.gov.hk

你今日打算去邊度避雨食嘢？留言分享～

#康城生活 #飲食 #驟雨 #雷暴 #週末預告 #TheLOHAS #LOHASPark #將軍澳`,category:`饮食`,style:`xiaohongshu`,author:`康城生活圈編輯`,authorAvatar:`☕️`,likes:0,commentsCount:0,createdAt:`2026-10-02T10:05:00+08:00`,tags:[`驟雨`,`飲食`,`避雨`,`週末`,`生活`],coverEmoji:`☕️`,gradient:`linear-gradient(135deg, #64748b, #f59e0b)`,disclaimer:`天氣以香港天文台為準；餐廳／商場營業以當日公布為準。生活資訊整理，唔係推介特定商戶。`},{id:`p49d`,title:`今日問題｜驟雨雷暴日出門，袋裡有一樣嘢好多人唔記得帶？☔️`,body:`❓今日問題：10月2日（五）天文台話短暫時間有陽光，有幾陣驟雨；稍後部分地區驟雨較多及有雷暴，約 27–32°C，降雨概率高。出門去食嘢／返工，袋裡有一樣嘢好多人唔記得帶，你估係咩？

✅ 答案：摺遮（或輕便雨衣）！「短暫陽光」最易騙到人，雷暴雨勢可以好大。

點解今日特別要講？（根據當日天文台公開天氣整理，只適用於 10月2日）
1️⃣ 短暫陽光轉驟雨，稍後局部雷暴；降雨概率高
2️⃣ 週末仍有幾陣驟雨機會
3️⃣ 雷暴／大雨時優先有蓋商場食嘢飲啡，海旁改短行或改時間
📌 當日概況：約 27–32°C；日出 06:15、日落 18:10

💡 小貼士（生活經驗分享）
• 摺遮入袋，唔好賭「唔會落」
• 雷暴避免空曠海旁同大樹下長留
• 濕透就入商場避一下再行
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日有冇帶遮？留言：A 摺遮隨身／B 靠商場有蓋位／C 淋完先買 🙋

想知商户试投／露出位（自助）：
https://hujhkukkyjkuy.github.io/lohas-life-forum/#/rates

#今日問題 #康城生活 #摺遮 #驟雨 #雷暴 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`☔️`,likes:0,commentsCount:0,createdAt:`2026-10-02T10:05:00+08:00`,tags:[`今日問題`,`摺遮`,`驟雨`,`雷暴`,`生活`],coverEmoji:`☔️`,gradient:`linear-gradient(135deg, #e0f2fe, #7dd3fc)`,disclaimer:`天氣以香港天文台為準，只適用於 2026年10月2日。生活貼士整理，唔係醫療意見。`},{id:`p48`,title:`國慶日酷熱＋驟雨預告｜康城週末室內消暑小貼士🍜`,body:`📅 今日（10月1日，星期四・國慶日）天文台預測：大致天晴；日間部分地區極端酷熱；稍後漸轉多雲，有幾陣驟雨，局部地區可能有雷暴。氣溫約 28–34°C，降雨概率「中低」。日出 06:15、日落 18:11。

⚠️ 生效警告：酷熱天氣警告；黃色火災危險警告（火災危險性頗高）。

未來一兩日（五、六）驟雨較多，高溫會緩解——週末出街記得帶遮同留意即時天氣。

🏠 康城屋友可以點安排？（生活層，唔係活動主辦資訊）
1️⃣ 日間極端酷熱：優先去 The LOHAS／有冷氣嘅室內食嘢、行商場，補充足夠水分
2️⃣ 海旁散步／放風：改清晨或日落後（今日日落約 18:11），避免猛烈陽光時段長時間曝曬
3️⃣ 黃色火災危險警告生效：戶外活動留意火種／唔好亂棄煙蒂；以天文台最新警告為準
4️⃣ 五、六有幾陣驟雨同可能雷暴：出門帶摺遮，戶外行程留彈性，轉室內 brunch／甜品打卡都得

天氣同警告以天文台為準：https://www.hko.gov.hk
炎熱天氣注意：https://www.hko.gov.hk/tc/wservice/warning/hotwxadv.htm

你週末打算去邊度消暑／避雨？留言分享～

#康城生活 #國慶日 #酷熱天氣 #週末預告 #TheLOHAS #LOHASPark #將軍澳`,category:`生活`,style:`xiaohongshu`,author:`康城生活圈編輯`,authorAvatar:`🍜`,likes:0,commentsCount:0,createdAt:`2026-10-01T10:00:00+08:00`,tags:[`國慶日`,`酷熱天氣`,`週末`,`室內消暑`,`生活`],coverEmoji:`🍜`,gradient:`linear-gradient(135deg, #0ea5e9, #f97316)`,disclaimer:`天氣以香港天文台為準；商場營業／活動以當日公布為準。生活資訊整理，唔係醫療建議。`},{id:`p48b`,title:`今日問題｜國慶日日間酷熱稍後有驟雨，袋裡有一樣嘢仍然唔好漏？☂️`,body:`❓今日問題：10月1日（四・國慶日）天文台話日間部分地區極端酷熱約 28–34°C，稍後漸轉多雲有幾陣驟雨，局部或有雷暴。出門去商場／短行，袋裡有一樣嘢仍然唔好漏，你估係咩？

✅ 答案：摺遮！朝早睇落天晴最易「唔帶」，午後驟雨一來就濕定。

點解今日特別要講？（根據當日天文台公開天氣整理，只適用於 10月1日）
1️⃣ 國慶日：酷熱警告＋黃色火災危險警告相關風險需留意
2️⃣ 日間極端酷熱，稍後驟雨、局部或有雷暴；未來一兩日驟雨較多
3️⃣ 週末出街都要預留帶遮彈性
📌 當日概況：天晴轉驟雨，約 28–34°C；日出 06:15、日落 18:11

💡 小貼士（生活經驗分享）
• 摺遮常備袋側；日間優先商場有冷氣消暑
• 海旁改清晨／日落後；雷暴避免空曠長留
• 帶水＋摺遮，酷熱同驟雨兩邊都穩
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你國慶出街有冇帶遮？留言：A 摺遮隨身／B 靠買即棄／C 淋過先醒 🙋

想知商户试投／露出位（自助）：
https://hujhkukkyjkuy.github.io/lohas-life-forum/#/rates

#今日問題 #康城生活 #摺遮 #國慶日 #驟雨 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`☂️`,likes:0,commentsCount:0,createdAt:`2026-10-01T10:05:00+08:00`,tags:[`今日問題`,`摺遮`,`國慶日`,`驟雨`,`生活`],coverEmoji:`☂️`,gradient:`linear-gradient(135deg, #dbeafe, #93c5fd)`,disclaimer:`天氣以香港天文台為準，只適用於 2026年10月1日。生活貼士整理，唔係醫療意見。`},{id:`p47`,title:`酷熱天氣警告｜康城養狗屋友護熱小筆記🐶`,body:`📅 今日（9月30日，星期三）天文台預測大致天晴、日間酷熱，氣溫約 29–34°C，降雨概率「低」。日出 06:14、日落 18:12。⚠️ 酷熱天氣警告仍然生效。

漁護署（pets.gov.hk）公開提醒：狗隻散熱主要靠喘氣，酷熱潮濕更容易過熱。以下係生活層整理（唔係獸醫診斷）：

1️⃣ 室外活動盡量改氣溫較低嘅清晨同傍晚；悶熱潮濕日子最好日落後先放狗，避免過度運動
2️⃣ 放狗隨身帶涼水；出現疲勞／中暑徵兆要即刻去陰涼處休息同餵水，持續就睇獸醫
3️⃣ 絕對唔好將狗留喺車內（即使停車短暫／陰涼位）
4️⃣ 室內／戶外都要有陰涼或冷氣；短鼻品種（例如八哥、鬥牛犬等）要格外小心

🏠 康城屋友可以點做？
・海旁／屋苑散步改日出前後或日落後（今日日落約 18:12）
・日間酷熱就留有冷氣嘅室內，記得備足乾淨涼水
・放完狗記得清理糞便，做盡責任寵物主人

天氣同警告以天文台為準：https://www.hko.gov.hk
狗隻護熱資訊：https://pets.gov.hk/tc_chi/proper_care_of_pets/dogs/proper_care.html

你哋毛孩今日幾點出街？留言分享～

#康城生活 #酷熱天氣 #寵物 #養狗 #LOHASPark #將軍澳`,category:`生活`,style:`xiaohongshu`,author:`康城生活圈編輯`,authorAvatar:`🐶`,likes:0,commentsCount:0,createdAt:`2026-09-30T09:55:00+08:00`,tags:[`酷熱天氣`,`寵物`,`護熱`,`生活`],coverEmoji:`🐶`,gradient:`linear-gradient(135deg, #0369a1, #fbbf24)`,disclaimer:`生活資訊整理，唔係獸醫建議；如狗隻出現不適請盡快求診。`},{id:`p47b`,title:`今日問題｜酷熱天出街／放狗，頭上有一樣嘢好多人唔記得戴？🧢`,body:`❓今日問題：9月30日（三）天文台話大致天晴、日間酷熱約 29–34°C，酷熱天氣警告仍然生效。出街行海旁或者放狗，頭上有一樣嘢好多人唔記得戴，你估係咩？

✅ 答案：太陽帽（闊邊更好）！酷熱＋猛烈日曬，遮頭可以減低曝曬同中暑風險。

點解今日特別要講？（根據當日天文台公開天氣整理，只適用於 9月30日）
1️⃣ 酷熱警告生效；約 29–34°C；降雨概率低
2️⃣ 日間陽光猛，海旁無遮擋更晒
3️⃣ 養狗屋友：室外活動改清晨／日落後，都要記帶水畀自己同毛孩
📌 當日概況：天晴酷熱，日出 06:14、日落 18:12

💡 小貼士（生活經驗分享）
• 帽 + 水樽一齊帶；潤膚／防曬按個人需要
• 悶熱日子最好日落後先放狗；唔好留寵物喺車內
• 短鼻犬種更要小心熱喘息
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日有冇戴帽？留言：A 有戴／B 靠遮陽位／C 晒完先後悔 🙋

想知商户试投／露出位（自助）：
https://hujhkukkyjkuy.github.io/lohas-life-forum/#/rates

#今日問題 #康城生活 #太陽帽 #酷熱天氣 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`🧢`,likes:0,commentsCount:0,createdAt:`2026-09-30T10:05:00+08:00`,tags:[`今日問題`,`太陽帽`,`酷熱天氣`,`防曬`,`生活`],coverEmoji:`🧢`,gradient:`linear-gradient(135deg, #fef3c7, #fde68a)`,disclaimer:`天氣以香港天文台為準，只適用於 2026年9月30日。生活／寵物護理貼士整理，唔係獸醫或醫療意見。`},{id:`p46`,title:`酷熱天氣警告生效｜康城住戶消暑小筆記☀️`,body:`📅 今日（9月29日，星期二）天文台發出「酷熱天氣警告」，預測大致天晴、日間酷熱，氣溫約 28–33°C，降雨概率「低」。日出 06:14、日落 18:13。

呢啲係天文台公開建議嘅重點（生活層整理，唔係醫療建議）：
1️⃣ 多補充水分，慎防中暑；出現頭暈、頭痛、噁心、氣促要即刻陰涼處休息，需要就求醫
2️⃣ 減少長時間喺猛烈陽光下曝曬；戶外活動盡量改早啲或黃昏後
3️⃣ 室內保持通風；長者、幼兒、慢性病患者特別要留意
4️⃣ 極端酷熱時避免劇烈運動

🏠 康城屋友可以點做？
・日間去 The LOHAS／有冷氣嘅室內空間避暑（營業時間以商場當日為準）
・海旁散步／遛狗改日出前後或日落後，記得帶水
・放工行路都帶支水，唔好硬撐

完整天氣同警告以天文台為準：https://www.hko.gov.hk
炎熱天氣注意事項：https://www.hko.gov.hk/tc/wservice/warning/hotwxadv.htm

你今日點消暑？留言分享～

#康城生活 #酷熱天氣 #消暑 #LOHASPark #將軍澳`,category:`生活`,style:`xiaohongshu`,author:`康城生活圈編輯`,authorAvatar:`☀️`,likes:0,commentsCount:0,createdAt:`2026-09-29T09:50:00+08:00`,tags:[`酷熱天氣`,`消暑`,`貼士`,`生活`],coverEmoji:`☀️`,gradient:`linear-gradient(135deg, #ea580c, #fbbf24)`},{id:`p46b`,title:`今日問題｜酷熱天氣警告生效，袋裡有一樣嘢好多人唔記得帶？💧`,body:`❓今日問題：9月29日（二）天文台發出酷熱天氣警告，大致天晴、日間酷熱，約 28–33°C。行去康城站／商場，袋裡有一樣嘢好多人唔記得帶，你估係咩？

✅ 答案：水／水樽！高溫日子最易覺得「好近唔使帶」，結果一出汗就口乾。

點解今日特別要講？（根據當日天文台公開天氣整理，只適用於 9月29日）
1️⃣ 酷熱天氣警告生效；日間酷熱約 28–33°C；降雨概率低
2️⃣ 吹和緩西南風；猛烈日曬下長時間戶外易中暑風險升高
3️⃣ 長者、幼兒、慢性病患者要特別留意
📌 當日概況：天晴酷熱，日出 06:14、日落 18:13

💡 小貼士（生活經驗分享）
• 細樽水入袋，入商場再補
• 戶外改清晨／黃昏；日間優先有冷氣室內
• 頭暈、頭痛、噁心就要陰涼處休息，需要就求醫
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日有冇帶水？留言：A 隨身水樽／B 靠買支／C 唔記得，口乾先醒 🙋

想知商户试投／露出位（自助）：
https://hujhkukkyjkuy.github.io/lohas-life-forum/#/rates

#今日問題 #康城生活 #補水 #酷熱天氣 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`💧`,likes:0,commentsCount:0,createdAt:`2026-09-29T10:05:00+08:00`,tags:[`今日問題`,`補水`,`酷熱天氣`,`水樽`,`生活`],coverEmoji:`💧`,gradient:`linear-gradient(135deg, #ecfeff, #a5f3fc)`,disclaimer:`天氣以香港天文台為準，只適用於 2026年9月29日。生活貼士整理，唔係醫療意見。`},{id:`p45`,title:`康城站行 10 分鐘上跨灣大橋睇日落🌇｜路線 + 注意事項`,body:`住康城嘅你，行過將軍澳跨灣大橋未？🌉

📌 基本資料（公開資料）
・2022 年 12 月通車，全長約 1.8 公里，約 1 公里係海上高架橋
・橋北面有行人路 + 單車徑，仲有觀景台同座位
・一頭係康城（東面入口），另一頭落橋行幾分鐘就到調景嶺站

🚶 由康城站點行（約 10 分鐘）
港鐵康城站 B 出口 → 經 The LOHAS 落巴士總站 → 沿行人路向海邊方向行 → 跟指示牌入大橋東面入口

🌅 小貼士
1️⃣ 出發前睇天文台「日出日落時間」，提早 20–30 分鐘到最靚
2️⃣ 橋上當風，帶件風褸
3️⃣ 行人同單車共用橋面，行人行行人路、單車慢慢踩，互相禮讓
4️⃣ 風速達每小時 40 公里，當局會封閉行人路同單車徑，大風天記得留意
5️⃣ 行完唔想行返轉頭？直接喺調景嶺站搭港鐵返康城

你最鍾意喺邊個位影大橋？留言分享你嘅機位📸

#康城生活 #跨灣大橋 #將軍澳日落 #LOHASPark #康城散步`,category:`休闲海旁`,style:`xiaohongshu`,author:`康城生活圈編輯`,authorAvatar:`🌉`,likes:0,commentsCount:0,createdAt:`2026-09-28T19:30:00+08:00`,tags:[`跨灣大橋`,`日落`,`散步`,`海旁`],coverEmoji:`🌉`,gradient:`linear-gradient(135deg, #7c3aed, #f97316)`},{id:`p45b`,title:`今日問題｜星期一放工行跨灣大橋睇日落，身上有一樣嘢好多人唔記得帶？🧥`,body:`❓今日問題：9月28日（一）天文台話今晚大致天晴，局部有驟雨；橋上風大過屋苑入面。放工行跨灣大橋睇日落，身上有一樣嘢好多人唔記得帶，你估係咩？

✅ 答案：薄外套／風褸！橋面行人路風大，日落前後體感涼過商場出面。

點解今日特別要講？（根據當日天文台公開天氣整理，只適用於 9月28日）
1️⃣ 大致天晴，局部有驟雨機會
2️⃣ 翌日（9/29）日間酷熱、降雨概率低；酷熱警告臨近，橋上日夜溫差大
3️⃣ 跨灣大橋行人路遇強風或會封閉——出發前睇天氣
📌 當日概況：天晴為主，日落約 18:13；橋上風感明顯

💡 小貼士（生活經驗分享）
• 薄外套入袋，唔使佔手
• 日落前 20–30 分鐘到最靚；帶水（翌日更熱）
• 風大就唔好企貼欄河影相太耐
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你上橋有冇凍過？留言：A 有帶外套／B 靠快走／C 凍到发誓下次带 🙋

想知商户试投／露出位（自助）：
https://hujhkukkyjkuy.github.io/lohas-life-forum/#/rates

#今日問題 #康城生活 #跨灣大橋 #薄外套 #日落 #LOHASPark #將軍澳`,category:`休闲海旁`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`🧥`,likes:0,commentsCount:0,createdAt:`2026-09-28T10:05:00+08:00`,tags:[`今日問題`,`薄外套`,`跨灣大橋`,`日落`,`休闲海旁`],coverEmoji:`🧥`,gradient:`linear-gradient(135deg, #fff7ed, #fed7aa)`,disclaimer:`天氣以香港天文台為準，只適用於 2026年9月28日。生活貼士整理，唔係醫療意見。橋上安全以當日管理及天文台為準。`},{id:`p74`,title:`今日問題｜週末商場食完嘢，手黏黏地，有一樣嘢好用？🧴`,body:`❓今日問題：9月27日（日）週末商場 brunch／甜品後手黏黏，有一樣嘢出街好用，你估係咩？

✅ 答案：免洗酒精搓手液（或者濕紙巾）！食完甜品、摸完扶手都可以清潔。

點解今日特別要講？（根據當日天文台公開天氣整理，只適用於 9月27日）
1️⃣ 週末商場人多，接觸面多
2️⃣ 天氣仍然偏熱，出汗後更想清潔雙手
3️⃣ 唔係醫療消毒建議，只係生活方便
📌 當日概況：多雲間晴，週末商場人流較高

💡 小貼士（生活經驗分享）
• 袋裡放支細裝搓手液
• 清潔後先摸眼睛口鼻
• 有傷口滲液就要用清水同適當護理
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日有冇做到？留言分享你嘅選擇啦 🙋

#今日問題 #康城生活 #今日問題 #清潔雙手 #商場 #LOHASPark #將軍澳`,category:`饮食`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`🧴`,likes:0,commentsCount:0,createdAt:`2026-09-27T10:05:00+08:00`,tags:[`今日問題`,`今日問題`,`清潔雙手`,`商場`,`週末`],coverEmoji:`🧴`,gradient:`linear-gradient(135deg, #fce7f3, #fda4af)`,disclaimer:`天氣以香港天文台為準，只適用於 2026年9月27日。生活貼士整理，唔係醫療意見。`},{id:`p73`,title:`今日問題｜週末海旁踩單車，車上有一樣嘢好多人唔記得檢？🔔`,body:`❓今日問題：9月26日（六）週末海旁慢踩單車，安全上有一樣嘢好多人唔記得檢，你估係咩？

✅ 答案：鈴同剎！出發前撳鈴試剎，行人多先安全。

點解今日特別要講？（根據當日天文台公開天氣整理，只適用於 9月26日）
1️⃣ 週末海旁人流高，要預早示意
2️⃣ 天晴偏熱，短程慢踩即可
3️⃣ 單車同行人要互相禮讓
📌 當日概況：大致天晴，適合海旁慢騎短程

💡 小貼士（生活經驗分享）
• 出發前試鈴試剎試胎壓
• 戴帽／護具按個人需要
• 唔好戴耳機太大聲，留意周圍
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日有冇做到？留言分享你嘅選擇啦 🙋

#今日問題 #康城生活 #今日問題 #單車 #鈴聲 #LOHASPark #將軍澳`,category:`休闲海旁`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`🔔`,likes:0,commentsCount:0,createdAt:`2026-09-26T10:05:00+08:00`,tags:[`今日問題`,`今日問題`,`單車`,`鈴聲`,`週末`],coverEmoji:`🔔`,gradient:`linear-gradient(135deg, #bbf7d0, #38bdf8)`,disclaimer:`天氣以香港天文台為準，只適用於 2026年9月26日。生活貼士整理，唔係醫療意見。`},{id:`p72`,title:`今日問題｜夜晚行海旁燈帶，袋裡有一樣小物更安心？🔦`,body:`❓今日問題：9月25日（五）放工後行海旁燈帶，光線唔一定夠，有一樣小物更安心，你估係咩？

✅ 答案：電話手電筒（預先知點開）或者細電筒！暗位同梯級更清楚。

點解今日特別要講？（根據當日天文台公開天氣整理，只適用於 9月25日）
1️⃣ 秋夜日落後較早，海旁部分路段偏暗
2️⃣ 週末將至，夜間行人單車較多
3️⃣ 電量充足先開手電筒
📌 當日概況：大致天晴，夜間清涼少少

💡 小貼士（生活經驗分享）
• 出發前確認電話電量
• 著淺色衫容易俾人睇到
• 單車徑同行人路分開行
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日有冇做到？留言分享你嘅選擇啦 🙋

#今日問題 #康城生活 #今日問題 #夜行 #手電筒 #LOHASPark #將軍澳`,category:`休闲海旁`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`🔦`,likes:0,commentsCount:0,createdAt:`2026-09-25T10:05:00+08:00`,tags:[`今日問題`,`今日問題`,`夜行`,`手電筒`,`海旁`],coverEmoji:`🔦`,gradient:`linear-gradient(135deg, #1e3a5f, #67e8f9)`,disclaimer:`天氣以香港天文台為準，只適用於 2026年9月25日。生活貼士整理，唔係醫療意見。`},{id:`p71`,title:`今日問題｜出門趕時間，大門有一樣嘢好多人先發現唔見？🔑`,body:`❓今日問題：9月24日（四）趕車出門，站喺門口先緊張，有一樣嘢好多人成日臨出門先搵，你估係咩？

✅ 答案：鎖匙（或者門卡）固定位置！唔好每次「最後先搵」。

點解今日特別要講？（根據當日天文台公開天氣整理，只適用於 9月24日）
1️⃣ 返工日節奏快，搵鎖匙最食時間
2️⃣ 匆忙出門更容易漏燈漏冷氣
3️⃣ 固定位可減壓
📌 當日概況：多雲至晴，日間偏熱

💡 小貼士（生活經驗分享）
• 玄關放鎖匙盤／掛鉤，回家即放
• 出門前心算：鎖匙、電話、錢包、八達通
• 備用鎖匙交信任家人保管
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日有冇做到？留言分享你嘅選擇啦 🙋

#今日問題 #康城生活 #今日問題 #鎖匙 #出門 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`🔑`,likes:0,commentsCount:0,createdAt:`2026-09-24T10:05:00+08:00`,tags:[`今日問題`,`今日問題`,`鎖匙`,`出門`,`生活`],coverEmoji:`🔑`,gradient:`linear-gradient(135deg, #f5f5f4, #a8a29e)`,disclaimer:`天氣以香港天文台為準，只適用於 2026年9月24日。生活貼士整理，唔係醫療意見。`},{id:`p70`,title:`今日問題｜天晴出海旁，眼有一樣嘢好多人唔記得戴？🕶️`,body:`❓今日問題：9月23日（三）天晴偏熱，海旁反光強，眼有一樣嘢好多人唔記得戴，你估係咩？

✅ 答案：太陽眼鏡！減少強光同水面反光刺眼。

點解今日特別要講？（根據當日天文台公開天氣整理，只適用於 9月23日）
1️⃣ 日間陽光較強，海面反光明顯
2️⃣ 氣溫約 28–32°C，短行都要護眼護頭
3️⃣ 吹風日子沙塵偶有，眼鏡都有幫助
📌 當日概況：大致天晴，日間炎熱

💡 小貼士（生活經驗分享）
• 揀合適遮光度，唔好買過暗影響交通視線
• 同帽一齊用更舒服
• 唔戴都要避免長時間對住強光
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日有冇做到？留言分享你嘅選擇啦 🙋

#今日問題 #康城生活 #今日問題 #太陽眼鏡 #海旁 #LOHASPark #將軍澳`,category:`休闲海旁`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`🕶️`,likes:0,commentsCount:0,createdAt:`2026-09-23T10:05:00+08:00`,tags:[`今日問題`,`今日問題`,`太陽眼鏡`,`海旁`,`晴天`],coverEmoji:`🕶️`,gradient:`linear-gradient(135deg, #fef08a, #67e8f9)`,disclaimer:`天氣以香港天文台為準，只適用於 2026年9月23日。生活貼士整理，唔係醫療意見。`},{id:`p69`,title:`今日問題｜雨天返工，鞋襪濕透之前可以點準備？🧦`,body:`❓今日問題：9月22日（二）有驟雨，返工鞋襪濕咗好難受，有一樣準備好多人唔做，你估係咩？

✅ 答案：備一對薄襪（或者鞋墊袋裝）放公司／袋裡！濕咗可以換，舒適得多。

點解今日特別要講？（根據當日天文台公開天氣整理，只適用於 9月22日）
1️⃣ 驟雨日地面濕滑，鞋易入水
2️⃣ 冷氣房著濕襪好易着凉
3️⃣ 短途都可能踩到積水
📌 當日概況：多雲有驟雨，局部可能較大雨點

💡 小貼士（生活經驗分享）
• 袋裡密封袋放一對薄襪
• 入辦公室先抹乾鞋再換襪
• 行慢啲避積水，唔好衝燈
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日有冇做到？留言分享你嘅選擇啦 🙋

#今日問題 #康城生活 #今日問題 #雨天 #備襪 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`🧦`,likes:0,commentsCount:0,createdAt:`2026-09-22T10:05:00+08:00`,tags:[`今日問題`,`今日問題`,`雨天`,`備襪`,`生活`],coverEmoji:`🧦`,gradient:`linear-gradient(135deg, #dbeafe, #7dd3fc)`,disclaimer:`天氣以香港天文台為準，只適用於 2026年9月22日。生活貼士整理，唔係醫療意見。`},{id:`p68`,title:`今日問題｜出門搭車入閘，有一樣嘢好多人先發現唔夠用？💳`,body:`❓今日問題：9月21日（一）返工趕車，入閘先發現有問題，有一樣嘢好多人平時唔記得查，你估係咩？

✅ 答案：八達通餘額（或者手機支付有冇開好）！餘額不足最阻頭阻勢。

點解今日特別要講？（根據當日天文台公開天氣整理，只適用於 9月21日）
1️⃣ 星期一繁忙時間，排隊加值更急
2️⃣ 天氣唔穩時人人趕車，延誤好易疊加
3️⃣ 出閘前確認支付工具正常
📌 當日概況：多雲，有一兩陣驟雨機會

💡 小貼士（生活經驗分享）
• 出門前睇一眼餘額，低過 $50 先加
• 手機支付記得開藍牙／NFC
• 備用小量現金應急都得
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日有冇做到？留言分享你嘅選擇啦 🙋

#今日問題 #康城生活 #今日問題 #八達通 #返工 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`💳`,likes:0,commentsCount:0,createdAt:`2026-09-21T10:05:00+08:00`,tags:[`今日問題`,`今日問題`,`八達通`,`返工`,`交通`],coverEmoji:`💳`,gradient:`linear-gradient(135deg, #e2e8f0, #94a3b8)`,disclaimer:`天氣以香港天文台為準，只適用於 2026年9月21日。生活貼士整理，唔係醫療意見。`},{id:`p67`,title:`今日問題｜親子週末商場＋戶外，袋裡有一樣嘢好多人唔記得備？👕`,body:`❓今日問題：9月20日（日）親子行商場再出戶外，小朋友容易汗濕或者污糟，有一樣嘢好多人唔記得備，你估係咩？

✅ 答案：換衫！（一件上衣就得）汗濕／污糟即刻換，大人小朋友都自在。

點解今日特別要講？（根據當日天文台公開天氣整理，只適用於 9月20日）
1️⃣ 星期日行程長，小朋友易出汗弄髒
2️⃣ 天氣偏熱潮濕，濕衫貼身好唔舒服
3️⃣ 商場洗手間方便換衫
📌 當日概況：多雲間晴，日間偏熱，適合商場＋短戶外

💡 小貼士（生活經驗分享）
• 用密封袋分開淨衫同污糟衫
• 順手帶濕紙巾同細毛巾
• 行程預留休息同飲水時間
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日有冇做到？留言分享你嘅選擇啦 🙋

#今日問題 #康城生活 #今日問題 #親子 #备用衫 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`👕`,likes:0,commentsCount:0,createdAt:`2026-09-20T10:05:00+08:00`,tags:[`今日問題`,`今日問題`,`親子`,`备用衫`,`週末`],coverEmoji:`👕`,gradient:`linear-gradient(135deg, #ddd6fe, #a5f3fc)`,disclaimer:`天氣以香港天文台為準，只適用於 2026年9月20日。生活貼士整理，唔係醫療意見。`},{id:`p66`,title:`今日問題｜週末海旁坐低休息，地下有一樣嘢好多人唔記得帶？🧺`,body:`❓今日問題：9月19日（六）週末想喺海旁坐低睇風景，地下有一樣嘢好多人唔記得帶，你估係咩？

✅ 答案：野餐墊／小墊！直接坐石壆或草地又熱又髒。

點解今日特別要講？（根據當日天文台公開天氣整理，只適用於 9月19日）
1️⃣ 週末海旁人多，有墊先坐得舒服
2️⃣ 日間仍然偏熱，墊可以揀陰涼位
3️⃣ 用完垃圾同墊一齊帶走
📌 當日概況：大致天晴，週末適合短時間海旁休憩

💡 小貼士（生活經驗分享）
• 選防水底墊，濕地都唔驚
• 帶小朋友記得墊夠大，玩具唔好散滿地
• 唔好霸佔通道同單車徑
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日有冇做到？留言分享你嘅選擇啦 🙋

#今日問題 #康城生活 #今日問題 #野餐墊 #海旁 #LOHASPark #將軍澳`,category:`休闲海旁`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`🧺`,likes:0,commentsCount:0,createdAt:`2026-09-19T10:05:00+08:00`,tags:[`今日問題`,`今日問題`,`野餐墊`,`海旁`,`週末`],coverEmoji:`🧺`,gradient:`linear-gradient(135deg, #fde68a, #5eead4)`,disclaimer:`天氣以香港天文台為準，只適用於 2026年9月19日。生活貼士整理，唔係醫療意見。`},{id:`p65`,title:`今日問題｜放工去超市，有一樣嘢唔帶就好易雙手唔夠？🛍️`,body:`❓今日問題：9月18日（五）放工去商場超市掃貨，有一樣嘢唔帶就好易雙手唔夠用，你估係咩？

✅ 答案：環保袋／购物袋！週末前超市人多，袋不夠就要提住一堆。

點解今日特別要講？（根據當日天文台公開天氣整理，只適用於 9月18日）
1️⃣ 星期五晚超市人流較高
2️⃣ 天氣偏熱，提住多袋更辛苦
3️⃣ 有袋可以一次過買齊，少跑第二轉
📌 當日概況：多雲至晴，局部有驟雨機會

💡 小貼士（生活經驗分享）
• 出門袋裡摺好兩隻環保袋
• 凍食同熟食分開裝
• 重嘢可問店員借手推車（按商場安排）
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日有冇做到？留言分享你嘅選擇啦 🙋

#今日問題 #康城生活 #今日問題 #環保袋 #超市 #LOHASPark #將軍澳`,category:`饮食`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`🛍️`,likes:0,commentsCount:0,createdAt:`2026-09-18T10:05:00+08:00`,tags:[`今日問題`,`今日問題`,`環保袋`,`超市`,`飲食`],coverEmoji:`🛍️`,gradient:`linear-gradient(135deg, #fef9c3, #86efac)`,disclaimer:`天氣以香港天文台為準，只適用於 2026年9月18日。生活貼士整理，唔係醫療意見。`},{id:`p64`,title:`今日問題｜冷氣房待耐，皮膚乾乾地，有一樣嘢好多人唔記得搽？🧴`,body:`❓今日問題：9月17日（四）入商場冷氣耐，手臂同小腿乾乾地，有一樣嘢好多人唔記得搽，你估係咩？

✅ 答案：潤膚乳（身體乳）！冷氣抽濕，皮膚水分走得快。

點解今日特別要講？（根據當日天文台公開天氣整理，只適用於 9月17日）
1️⃣ 室內冷氣令相對濕度下降
2️⃣ 初秋開始日夜溫差加大，皮膚易乾
3️⃣ 唔一定冬天先要潤膚
📌 當日概況：大致多雲，日間炎熱，室內外溫差大

💡 小貼士（生活經驗分享）
• 冲涼後3分鐘內搽潤膚效果較好
• 手肘膝蓋可加厚少少
• 有敏感或者痕癢反覆就應諮詢醫生／藥劑師
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日有冇做到？留言分享你嘅選擇啦 🙋

#今日問題 #康城生活 #今日問題 #潤膚 #冷氣 #LOHASPark #將軍澳`,category:`医疗`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`🧴`,likes:0,commentsCount:0,createdAt:`2026-09-17T10:05:00+08:00`,tags:[`今日問題`,`今日問題`,`潤膚`,`冷氣`,`皮膚`],coverEmoji:`🧴`,gradient:`linear-gradient(135deg, #fce7f3, #fbcfe8)`,disclaimer:`天氣以香港天文台為準，只適用於 2026年9月17日。生活貼士整理，唔係醫療意見。`},{id:`p63`,title:`今日問題｜黃昏海旁散步，有一樣嘢好多人唔記得防？🦟`,body:`❓今日問題：9月16日（三）黃昏稍涼啲，好多屋友去海旁散步，有一樣嘢好多人唔記得防，搞到痕到抓，你估係咩？

✅ 答案：防蚊（噴霧／貼）！水邊同綠化帶黃昏較多蚊。

點解今日特別要講？（根據當日天文台公開天氣整理，只適用於 9月16日）
1️⃣ 初秋黃昏潮濕，蚊蟲較活躍
2️⃣ 海旁草叢同樹蔭位蚊更多
3️⃣ 小朋友同寵物主人都要留意
📌 當日概況：多雲間晴，黃昏較適合短行

💡 小貼士（生活經驗分享）
• 出發前喺腳同手臂輕噴防蚊
• 著淺色長袖長褲都有幫助
• 咬親唔好猛抓，清潔後再處理
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日有冇做到？留言分享你嘅選擇啦 🙋

#今日問題 #康城生活 #今日問題 #防蚊 #海旁 #LOHASPark #將軍澳`,category:`休闲海旁`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`🦟`,likes:0,commentsCount:0,createdAt:`2026-09-16T10:05:00+08:00`,tags:[`今日問題`,`今日問題`,`防蚊`,`海旁`,`黃昏`],coverEmoji:`🦟`,gradient:`linear-gradient(135deg, #d1fae5, #6ee7b7)`,disclaimer:`天氣以香港天文台為準，只適用於 2026年9月16日。生活貼士整理，唔係醫療意見。`},{id:`p62`,title:`今日問題｜酷熱偏焗日子，袋裡有一樣消暑小物好用？🧊`,body:`❓今日問題：9月15日（二）天氣偏熱潮濕，行去車站一身汗，有一樣消暑小物好多人唔記得帶，你估係咩？

✅ 答案：涼感巾或者小風扇！抹一抹／吹一吹，比起淨係挨冷氣更即時。

點解今日特別要講？（根據當日天文台公開天氣整理，只適用於 9月15日）
1️⃣ 氣溫約 28–33°C，潮濕令人更焗
2️⃣ 酷熱時段避免長時間猛烈陽光下逗留
3️⃣ 長者幼兒要特別留意熱壓力
📌 當日概況：大致天晴至多雲，日間酷熱偏焗

💡 小貼士（生活經驗分享）
• 涼感巾預先沾水拧乾帶出街
• 感覺頭暈即去陰涼處休息
• 日間優先室內商場，海旁改清晨或傍晚短行
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日有冇做到？留言分享你嘅選擇啦 🙋

#今日問題 #康城生活 #今日問題 #消暑 #酷熱 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`🧊`,likes:0,commentsCount:0,createdAt:`2026-09-15T10:05:00+08:00`,tags:[`今日問題`,`今日問題`,`消暑`,`酷熱`,`生活`],coverEmoji:`🧊`,gradient:`linear-gradient(135deg, #cffafe, #38bdf8)`,disclaimer:`天氣以香港天文台為準，只適用於 2026年9月15日。生活貼士整理，唔係醫療意見。`},{id:`p61`,title:`今日問題｜返工日電話易冇電，袋裡有一樣嘢好多人唔記得帶？🔋`,body:`❓今日問題：9月14日（一）返工日導航、八達通 App、聯絡都靠電話，有一樣嘢好多人唔記得帶，你估係咩？

✅ 答案：尿袋／移動電源（或者短充電線）！出門趕路最驚半路低電。

點解今日特別要講？（根據當日天文台公開天氣整理，只適用於 9月14日）
1️⃣ 星期一行程密，電話用量高
2️⃣ 氣溫偏熱，手機亦容易熱同耗電
3️⃣ 商場同車廂唔一定有位叉電
📌 當日概況：多雲，局部有驟雨機會，日間炎熱

💡 小貼士（生活經驗分享）
• 出門前確認電量，低過 50% 帶尿袋
• 短線比長線更易收納
• 唔好一邊叉電一邊劇烈行山／曝曬
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日有冇做到？留言分享你嘅選擇啦 🙋

#今日問題 #康城生活 #今日問題 #充電 #返工 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`🔋`,likes:0,commentsCount:0,createdAt:`2026-09-14T10:05:00+08:00`,tags:[`今日問題`,`今日問題`,`充電`,`返工`,`生活`],coverEmoji:`🔋`,gradient:`linear-gradient(135deg, #e0e7ff, #c4b5fd)`,disclaimer:`天氣以香港天文台為準，只適用於 2026年9月14日。生活貼士整理，唔係醫療意見。`},{id:`p60`,title:`今日問題｜週末 brunch 人龍長，有一樣習慣可以慳好多時間？⏰`,body:`❓今日問題：9月13日（日）週末 brunch／商場食肆人多，想慳時間，有一樣習慣好多人唔做，你估係咩？

✅ 答案：早到或者先睇等位／取票時間！遲過 11 點通常隊長一截。

點解今日特別要講？（根據當日天文台公開天氣整理，只適用於 9月13日）
1️⃣ 星期日上午商場人流高
2️⃣ 天氣偏熱，室外等位更辛苦
3️⃣ 早到可以揀位同避開人潮
📌 當日概況：大致多雲至晴，日間偏熱

💡 小貼士（生活經驗分享）
• 目標 10:00–10:30 到，人少啲
• 等位時留喺冷氣範圍，帶水同濕紙巾
• 一家人可以一人排隊、其他人睇菜牌
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日有冇做到？留言分享你嘅選擇啦 🙋

#今日問題 #康城生活 #今日問題 #brunch #週末 #LOHASPark #將軍澳`,category:`饮食`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`⏰`,likes:0,commentsCount:0,createdAt:`2026-09-13T10:05:00+08:00`,tags:[`今日問題`,`今日問題`,`brunch`,`週末`,`飲食`],coverEmoji:`⏰`,gradient:`linear-gradient(135deg, #ffedd5, #fde68a)`,disclaimer:`天氣以香港天文台為準，只適用於 2026年9月13日。生活貼士整理，唔係醫療意見。`},{id:`p59`,title:`今日問題｜週末行海旁，頭上有一樣嘢好多人唔記得戴？🧢`,body:`❓今日問題：9月12日（六）週末天晴偏熱，行康城海旁散步，頭上有一樣嘢好多人唔記得戴，你估係咩？

✅ 答案：帽！（棒球帽、漁夫帽都得）遮返個面同頭頂，減少猛烈陽光直曬。

點解今日特別要講？（根據當日天文台公開天氣整理，只適用於 9月12日）
1️⃣ 週末日間炎熱，海旁曝曬更明顯
2️⃣ 氣溫約 28–33°C；紫外線唔好睇少
3️⃣ 風大時帽要戴穩或者用有繩款
📌 當日概況：大致天晴，日間炎熱，適合短行海旁

💡 小貼士（生活經驗分享）
• 出發前戴好帽，鼻樑耳仔都要留意防曬習慣
• 帶小朋友一齊戴帽更穩陣
• 休息時揀有樹蔭／有蓋位
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日有冇做到？留言分享你嘅選擇啦 🙋

#今日問題 #康城生活 #今日問題 #海旁 #帽 #LOHASPark #將軍澳`,category:`休闲海旁`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`🧢`,likes:0,commentsCount:0,createdAt:`2026-09-12T10:05:00+08:00`,tags:[`今日問題`,`今日問題`,`海旁`,`帽`,`週末`],coverEmoji:`🧢`,gradient:`linear-gradient(135deg, #fef3c7, #67e8f9)`,disclaimer:`天氣以香港天文台為準，只適用於 2026年9月12日。生活貼士整理，唔係醫療意見。`},{id:`p58`,title:`今日問題｜返工返學前，袋裡有一樣小物好多人唔記得補？🧻`,body:`❓今日問題：9月11日（五）天氣仍然偏熱潮濕，出街食嘢、搭車、抹手，有一樣小物好多人袋裡唔記得補，你估係咩？

✅ 答案：紙巾或者濕紙巾！潮濕炎熱日子出汗多，抹手抹嘴都用得著。

點解今日特別要講？（根據當日天文台公開天氣整理，只適用於 9月11日）
1️⃣ 氣溫約 28–33°C，潮濕偏焗
2️⃣ 週末前出街機會多，袋裡消耗品易用完
3️⃣ 洗手間唔一定有足夠紙巾
📌 當日概況：多雲間晴，局部有驟雨機會

💡 小貼士（生活經驗分享）
• 袋裡放一小包紙巾／濕紙巾備用
• 食完街頭小食記得清潔雙手
• 用完垃圾帶走，唔好留喺海旁
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日有冇做到？留言分享你嘅選擇啦 🙋

#今日問題 #康城生活 #今日問題 #紙巾 #生活 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`🧻`,likes:0,commentsCount:0,createdAt:`2026-09-11T10:05:00+08:00`,tags:[`今日問題`,`今日問題`,`紙巾`,`生活`,`出門`],coverEmoji:`🧻`,gradient:`linear-gradient(135deg, #ecfdf5, #99f6e4)`,disclaimer:`天氣以香港天文台為準，只適用於 2026年9月11日。生活貼士整理，唔係醫療意見。`},{id:`p57`,title:`今日問題｜商場冷氣好強，由街入去有一樣嘢好多人唔記得帶？🧥`,body:`❓今日問題：9月10日（四）日間仍然炎熱，入 The LOHAS／商場冷氣位，有一樣嘢好多人唔記得帶，搞到打冷震，你估係咩？

✅ 答案：薄外套或者披肩！街外熱、商場凍，一熱一凍最易唔舒服。

點解今日特別要講？（根據當日天文台公開天氣整理，只適用於 9月10日）
1️⃣ 日間炎熱約 28–33°C；室內冷氣通常明顯偏低
2️⃣ 初秋日夜同室內外溫差開始大
3️⃣ 長者同小朋友特別易冷
📌 當日概況：大致多雲至晴，日間炎熱

💡 小貼士（生活經驗分享）
• 出門袋裡塞件薄外套，入冷氣先著
• 冷飲唔好猛灌，畀身體適應溫差
• 出返街先除外套，唔好一身汗入冷氣
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日有冇做到？留言分享你嘅選擇啦 🙋

#今日問題 #康城生活 #今日問題 #冷氣 #薄外套 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`🧥`,likes:0,commentsCount:0,createdAt:`2026-09-10T10:05:00+08:00`,tags:[`今日問題`,`今日問題`,`冷氣`,`薄外套`,`商場`],coverEmoji:`🧥`,gradient:`linear-gradient(135deg, #fce7f3, #a5b4fc)`,disclaimer:`天氣以香港天文台為準，只適用於 2026年9月10日。生活貼士整理，唔係醫療意見。`},{id:`p56`,title:`今日問題｜九月仲多驟雨，出門袋裡有一樣嘢好多人都唔記得帶？☂️`,body:`❓今日問題：9月9日（三）初秋仍多驟雨同雷暴機會，氣溫約 27–32°C。出門行去康城站／商場，有一樣嘢好多人都唔記得帶，你估係咩？

✅ 答案：摺遮（或者即棄雨衣）！初秋驟雨來得急，唔帶遮好易濕身同濕鞋。

點解今日特別要講？（根據當日天文台公開天氣整理，只適用於 9月9日）
1️⃣ 今日局部有驟雨／雷暴機會；氣溫約 27–32°C
2️⃣ 吹和緩偏南至西南風；相對濕度偏高
3️⃣ 出門短程都可能落雨，摺遮最實際
📌 當日概況：初秋多雲間晴，間中有驟雨

💡 小貼士（生活經驗分享）
• 袋裡常備一把摺遮，濕咗可掛喺屋企通風位晾
• 雷暴時避免空曠海旁長留，改有蓋通道
• 濕滑地面行慢啲，扶手欄杆小心
• 天氣以天文台即時公布為準：https://www.hko.gov.hk

你今日有冇做到？留言分享你嘅選擇啦 🙋

#今日問題 #康城生活 #今日問題 #驟雨 #摺遮 #LOHASPark #將軍澳`,category:`生活`,style:`facebook`,author:`康城生活圈編輯`,authorAvatar:`☂️`,likes:0,commentsCount:0,createdAt:`2026-09-09T10:05:00+08:00`,tags:[`今日問題`,`今日問題`,`驟雨`,`摺遮`,`生活`],coverEmoji:`☂️`,gradient:`linear-gradient(135deg, #e0f2fe, #93c5fd)`,disclaimer:`天氣以香港天文台為準，只適用於 2026年9月9日。生活貼士整理，唔係醫療意見。`},{id:`p21`,title:`雨天升降机八卦大会｜你哋楼有冇呢啲人？😂`,body:`落大雨嗰阵升降机变咗社区剧场～

今日目击：
☂️ 带湿遮入lift、水滴成地
📦 快递小哥同邻居倾偈倾到漏咗几层
🐶 狗狗甩水，全厢人一齐笑

留言你嘅答案：你哋屋苑雨天升降机最经典场面系边个？

#康城生活 #雨天日常 #升降机八卦`,category:`生活`,style:`xiaohongshu`,author:`八卦阿仪`,authorAvatar:`☔`,likes:0,commentsCount:92,createdAt:`2026-09-22T18:40:00+08:00`,tags:[`雨天`,`升降机`,`留言`],coverEmoji:`🛗`,gradient:`linear-gradient(135deg, #0369a1, #7dd3fc)`},{id:`p22`,title:`The LOHAS 宵夜清单｜饿亲都有救🍜`,body:`夜晚十一点仲饿？整理咗一版「康城一带宵夜方向」畀夜猫子～

🔥 商场内：轻食／面／茶饮（以当日营业为准）
🥡 外卖：同座团购悭运费
🌊 海旁散步消化：边行边食请带走垃圾

你哋会点选？A 坐低慢慢食　B 打包返屋企　C 急冻叮叮

收藏下次用！（示范清单 · 非商场官方）

#宵夜 #TheLOHAS #康城饮食`,category:`饮食`,style:`xiaohongshu`,author:`夜喵Kitty`,authorAvatar:`🌙`,likes:0,commentsCount:67,createdAt:`2026-09-22T17:55:00+08:00`,tags:[`宵夜`,`清单`,`投票`],coverEmoji:`🍲`,gradient:`linear-gradient(135deg, #be123c, #fb7185)`,mediaType:`video`,videoScriptId:`v22-lohas-night-bites`,videoSrc:`videos/demo-food.mp4`},{id:`p23`,title:`海旁日落拍照点｜三角度一次过📸`,body:`短视频感口播标题先嚟一句：

「康城日落，三步影到杂志感」🌅

1️⃣ 石壆侧光：人像超温柔
2️⃣ 行人径直线：天空同海一齐入镜
3️⃣ 商场出海方向回头望：城市灯火渐亮

黄金时间约日落前 25 分钟。海风大记得夹稳头发～

留言你嘅答案：你最爱边个角度？

#日落 #海旁 #打卡 #短视频`,category:`休闲海旁`,style:`instagram`,author:`影相阿俊`,authorAvatar:`📷`,likes:0,commentsCount:54,createdAt:`2026-09-22T17:10:00+08:00`,tags:[`日落`,`拍照`,`口播`],coverEmoji:`🌅`,gradient:`linear-gradient(135deg, #ea580c, #fbbf24)`,mediaType:`video`,videoScriptId:`v23-sunset-spots`,videoSrc:`videos/demo-waterfront.mp4`},{id:`p24`,title:`投票贴｜留言你屋苑最恨／最爱嘅事`,body:`开个轻松投票，一齐倾下邻里生活～

❤️ 最爱可以系：海旁散步、港铁方便、邻居友善…
😤 最恨可以系：雨天等lift、周末人流、快递高峰…

规则：留言格式「最爱：xxx／最恨：xxx」
唔好指名道姓人身攻击，讲现象就得 🙌

你哋会点选？今日新鲜互动帖，留言你嘅答案！

#投票 #康城邻居 #生活圈`,category:`生活`,style:`facebook`,author:`邻里主持阿明`,authorAvatar:`🗳️`,likes:0,commentsCount:118,createdAt:`2026-09-22T16:20:00+08:00`,tags:[`投票`,`屋苑`,`互动`],coverEmoji:`💬`,gradient:`linear-gradient(135deg, #7c3aed, #c4b5fd)`},{id:`p25`,title:`週末 brunch 排队攻略｜悭半个钟秘技`,body:`康城週末 brunch 人龍真係见惯唔怪🥞

实用向（示范分享）：
⏰ 开市前 10–15 分钟到场
📱 查下店铺是否接受预约／排队 app
👥 2–3 人比大枱更快入座
☕ 唔想等？转轻食／咖啡先顶住

收藏下次用！有冇隐藏「唔使排咁耐」位？留言话我知～

#brunch #排队 #週末饮食`,category:`饮食`,style:`xiaohongshu`,author:`Brunch女Elle`,authorAvatar:`🥞`,likes:0,commentsCount:61,createdAt:`2026-09-22T14:05:00+08:00`,tags:[`brunch`,`排队`,`tips`],coverEmoji:`☕`,gradient:`linear-gradient(135deg, #b45309, #fde68a)`},{id:`p26`,title:`流感季口罩小贴士（生活层 · 非医疗建议）`,body:`转季人流多，分享几个「生活习惯」层面提醒～

😷 人多密闭空间可按个人需要戴口罩
🧼 返屋企先洗手、换衫
🧴 随身湿纸巾方便

⚠️ 以上只系社区生活资讯示意，唔系诊断、预防或治疗建议。如有不适请咨询合资格医护；紧急致电 999。

收藏下次用。留言你屋企有冇准备口罩／酒精？

#流感季 #口罩 #健康生活`,category:`医疗`,style:`xiaohongshu`,author:`健康邻居May`,authorAvatar:`😷`,likes:0,commentsCount:29,createdAt:`2026-09-22T11:30:00+08:00`,tags:[`流感季`,`口罩`,`贴士`],coverEmoji:`🌡️`,gradient:`linear-gradient(135deg, #dc2626, #fca5a5)`,mediaType:`video`,videoScriptId:`v26-mask-tips-flu`,videoSrc:`videos/demo-clinic-info.mp4`,disclaimer:`非医疗建议 · 仅供社区生活参考。紧急请致电 999。`},{id:`p27`,title:`二手傢俬攻略｜康城屋友点样交收先稳阵`,body:`搬屋／换傢俬，二手盘真係香 🛋️

经验分享：
1️⃣ 邻里群组／本区平台先睇口碑
2️⃣ 交收选商场公开位置（示范建议）
3️⃣ 量好门同升降机尺寸先付款
4️⃣ 大件最好两人搬，注意安全

留言你嘅答案：你买过最超值二手系乜？

#二手 #傢俬 #悭钱`,category:`生活`,style:`facebook`,author:`悭家阿Dee`,authorAvatar:`🪑`,likes:0,commentsCount:48,createdAt:`2026-09-22T10:15:00+08:00`,tags:[`二手`,`傢俬`,`交收`],coverEmoji:`📦`,gradient:`linear-gradient(135deg, #0f766e, #5eead4)`},{id:`p28`,title:`甜品打卡｜玻璃窗位甜到入心🍮`,body:`今日甜品份量夸张到想叫全座来睇 😍

推荐打卡姿势：
✨ 窗边逆光
✨ 竖拍留空位写字
✨ 海旁饭后散步消化

你哋会点选？芝士／抹茶／朱古力？留言投票～

#甜品 #打卡 #康城饮食`,category:`饮食`,style:`instagram`,author:`甜牙Momo`,authorAvatar:`🧁`,likes:0,commentsCount:43,createdAt:`2026-09-22T09:40:00+08:00`,tags:[`甜品`,`打卡`,`投票`],coverEmoji:`🍰`,gradient:`linear-gradient(135deg, #db2777, #f9a8d4)`},{id:`p29`,title:`夜跑路线｜海旁灯带超有感觉🏃`,body:`下班后夜跑，海风一吹即时醒神～

路线示意：屋苑 → 海旁行人径 → 折返（约 4–7km 可调）
tips：反光配件、带水、雨后小心湿滑

有跑友？留言约假日轻松 jog（示范社群）！
收藏下次用。

#夜跑 #海旁 #运动`,category:`生活`,style:`xiaohongshu`,author:`夜跑Cody`,authorAvatar:`🎧`,likes:0,commentsCount:41,createdAt:`2026-09-21T21:30:00+08:00`,tags:[`夜跑`,`路线`,`运动`],coverEmoji:`🌃`,gradient:`linear-gradient(135deg, #1e3a8a, #60a5fa)`},{id:`p30`,title:`一人食唔尴尬位｜坐低都好舒服✨`,body:`一个人食饭最怕「枱大到尴尬」——整理咗几类舒服位方向：

🪑 吧台／窗边单人位
📖 适合睇书打机嘅角落
🌙 夜晚灯光柔和、唔使同大枱对望

实际座位以店铺安排为准。留言你嘅答案：你一人食最常去边？

#一人食 #康城 #饮食`,category:`饮食`,style:`xiaohongshu`,author:`独食少女Yuki`,authorAvatar:`📖`,likes:0,commentsCount:55,createdAt:`2026-09-21T19:45:00+08:00`,tags:[`一人食`,`座位`,`舒服`],coverEmoji:`🥗`,gradient:`linear-gradient(135deg, #059669, #6ee7b7)`},{id:`p31`,title:`海风约会提案｜日落＋散步就够浪漫`,body:`短视频感口播：

「唔使大餐，海风已经系礼物」🌊

简易 itinerary：
咖啡 takeaway → 海旁慢行 → 日落位坐低倾偈 → 宵夜收尾

预算可高可低。你哋会点选？日头定黄昏？留言话我知～

#约会 #海旁 #浪漫`,category:`休闲海旁`,style:`instagram`,author:`海风情侣笔记`,authorAvatar:`💫`,likes:0,commentsCount:38,createdAt:`2026-09-21T18:20:00+08:00`,tags:[`约会`,`海风`,`日落`],coverEmoji:`💑`,gradient:`linear-gradient(135deg, #c026d3, #e879f9)`,mediaType:`video`,videoScriptId:`v31-seaside-date`,videoSrc:`videos/demo-waterfront.mp4`},{id:`p32`,title:`宠物友善角落｜狗狗都有社交位🐾`,body:`带狗出门，想找啲「人狗都自在」嘅角落～

观察分享（示范）：
🌳 海旁较空旷时段
💧 记得带水同拾便袋
🤝 问过先摸别人狗狗

留言你嘅答案：你哋屋苑附近边度最宠物友善？

#宠物 #狗狗 #康城生活`,category:`生活`,style:`facebook`,author:`汪星人家长Faye`,authorAvatar:`🐕`,likes:0,commentsCount:52,createdAt:`2026-09-21T16:00:00+08:00`,tags:[`宠物`,`友善`,`角落`],coverEmoji:`🐾`,gradient:`linear-gradient(135deg, #f59e0b, #fcd34d)`},{id:`p33`,title:`附近诊所点样预约？流程科普（资讯向）`,body:`整理咗一般「预约流程方向」畀新邻居参考（非任何诊所代言）：

1️⃣ 查官方网页／电话／App 是否接受预约
2️⃣ 准备：症状摘要、过敏史、保险卡（如有）
3️⃣ 问清楚：初诊／复诊、需时、取消政策
4️⃣ 到诊带身份证明，提早 10 分钟

⚠️ 本帖只系资讯科普示意，唔构成医疗建议。请自行核实各诊所安排；紧急请致电 999 或前往急症室。

收藏下次用。

#诊所 #预约 #资讯`,category:`医疗`,style:`facebook`,author:`资讯整理员Kay`,authorAvatar:`🏥`,likes:0,commentsCount:31,createdAt:`2026-09-21T14:30:00+08:00`,tags:[`诊所`,`预约`,`科普`],coverEmoji:`📋`,gradient:`linear-gradient(135deg, #0284c7, #7dd3fc)`,disclaimer:`示范资讯 · 非医疗建议。请自行核实诊所资料；紧急请致电 999。`},{id:`p34`,title:`咖啡拉花打卡｜康城 barista 手势好稳☕`,body:`今日拉花靚到唔忍得分享～心形？叶片？你估！

IG 风滤镜：暖色 + 一点点暗角
小红书风文案：地点大概 + 心情就够

留言你嘅答案：你点样叫咖啡最稳？美式／燕麦奶／少甜？

#咖啡 #拉花 #打卡`,category:`饮食`,style:`instagram`,author:`咖啡控Bowie`,authorAvatar:`☕`,likes:0,commentsCount:36,createdAt:`2026-09-21T12:10:00+08:00`,tags:[`咖啡`,`拉花`,`打卡`],coverEmoji:`🌸`,gradient:`linear-gradient(135deg, #78350f, #d6d3d1)`,mediaType:`video`,videoScriptId:`v34-latte-art`,videoSrc:`videos/demo-food.mp4`},{id:`p35`,title:`单车路径分享｜海旁慢骑最啱週末🚲`,body:`週末单车，唔使狂冲——慢慢睇海最舒服。

注意：
✅ 行人优先
✅ 响铃示意
✅ 停泊唔好挡通道
✅ 头盔按需要

你哋会点选？朝早定黄昏骑？留言约伴（示范）～

#单车 #海旁 #週末`,category:`休闲海旁`,style:`xiaohongshu`,author:`骑行阿辉`,authorAvatar:`🚲`,likes:0,commentsCount:27,createdAt:`2026-09-21T09:20:00+08:00`,tags:[`单车`,`路径`,`海旁`],coverEmoji:`🚴`,gradient:`linear-gradient(135deg, #0f766e, #99f6e4)`},{id:`p36`,title:`週末亲子半日游｜商场＋海旁刚刚好👨‍👩‍👧‍👦`,body:`带细路出街，行程唔好排太满～

建议节奏：
上午室内活动／轻食
下午海旁吹风跑跑跳跳
预留小睡／尿片时间

留言你嘅答案：你哋亲子週末最常去边？

#亲子 #週末 #康城`,category:`生活`,style:`facebook`,author:`两孩妈Clara`,authorAvatar:`👨‍👧‍👦`,likes:0,commentsCount:44,createdAt:`2026-09-21T08:00:00+08:00`,tags:[`亲子`,`週末`,`行程`],coverEmoji:`🎈`,gradient:`linear-gradient(135deg, #ea580c, #fdba74)`},{id:`p37`,title:`狗狗友善时段｜避开人潮更自在🐶`,body:`观察：平日早上／晚饭后海旁相对松动，週末下午较挤。

贴士：牵引绳、拾便袋、热天注意脚掌烫。
你哋会点选？朝早定夜晚放风？

短视频感标题：「呢个时段，狗狗都笑得到」

#狗狗 #海旁 #宠物友善`,category:`休闲海旁`,style:`xiaohongshu`,author:`狗奴Sam`,authorAvatar:`🦮`,likes:0,commentsCount:39,createdAt:`2026-09-20T20:15:00+08:00`,tags:[`狗狗`,`时段`,`海旁`],coverEmoji:`🦴`,gradient:`linear-gradient(135deg, #0369a1, #38bdf8)`},{id:`p38`,title:`药房 OTC 常识｜睇标籤先好買（资讯）`,body:`去药房买成药前，可以养成嘅「资讯习惯」：

🏷️ 睇清楚适应／警告标籤
📅 留意有效期
💬 唔肯定就问药剂师
🚫 唔好听信不明来源偏方

⚠️ 本帖唔系用药建议，亦唔推荐任何品牌。身体不适请咨询医生或药剂师；紧急致电 999。

收藏下次用。

#药房 #OTC #常识`,category:`医疗`,style:`facebook`,author:`资讯整理员Kay`,authorAvatar:`💊`,likes:0,commentsCount:22,createdAt:`2026-09-20T18:40:00+08:00`,tags:[`药房`,`OTC`,`常识`],coverEmoji:`🏪`,gradient:`linear-gradient(135deg, #0e7490, #67e8f9)`,disclaimer:`社区资讯示意 · 非用药／医疗建议。请咨询专业人士；紧急请致电 999。`},{id:`p39`,title:`口播标题合集｜海旁短视频这样开场🎬`,body:`拍海旁短视频唔知点开场？借几句示范口播：

「三十秒教你影到康城日落」
「海风一吹，加班疲惫消失」
「呢个角度，朋友会以为你去咗旅行」

你哋会点选边句？留言你嘅答案，我再出下一辑～

#短视频 #口播 #海旁`,category:`休闲海旁`,style:`instagram`,author:`短视频阿禾`,authorAvatar:`🎥`,likes:0,commentsCount:48,createdAt:`2026-09-20T17:05:00+08:00`,tags:[`短视频`,`口播`,`标题`],coverEmoji:`🎤`,gradient:`linear-gradient(135deg, #4f46e5, #a5b4fc)`,mediaType:`video`,videoScriptId:`v39-waterfront-hooks`,videoSrc:`videos/demo-waterfront.mp4`},{id:`p40`,title:`快递高峰避雷｜自取柜时段心得📦`,body:`最近收件高峰，大堂挤到爆～

心得：
• 能选商场自取柜就选
• 避开晚饭后 7–9 点
• 大件提早同管理处／快递沟通（按你屋苑规定）

留言你嘅答案：你哋楼最挤系几点？

#快递 #生活hack #康城`,category:`生活`,style:`xiaohongshu`,author:`收件狂魔Jen`,authorAvatar:`📭`,likes:0,commentsCount:57,createdAt:`2026-09-20T15:30:00+08:00`,tags:[`快递`,`自取`,`tips`],coverEmoji:`📬`,gradient:`linear-gradient(135deg, #334155, #94a3b8)`},{id:`p41`,title:`海旁野餐轻装清单｜唔使大阵仗🧺`,body:`轻便版：垫、湿巾、水果、冰茶、垃圾袋。
重点：食完带走，海旁先会一直靓。

你哋会点选？二人世界定朋友局？留言～收藏下次用！

#野餐 #海旁 #周末`,category:`休闲海旁`,style:`facebook`,author:`picnic.with.jo`,authorAvatar:`🧺`,likes:0,commentsCount:24,createdAt:`2026-09-20T13:50:00+08:00`,tags:[`野餐`,`清单`,`海旁`],coverEmoji:`🍇`,gradient:`linear-gradient(135deg, #15803d, #86efac)`},{id:`p42`,title:`Hidden gem 茶饮｜少甜都好味🧋`,body:`试咗杯少甜茶饮，海旁边行边饮超爽。
天气热记得多补水；杯袋请丢入垃圾桶。

留言你嘅答案：全糖／少甜／无糖派？

#茶饮 #康城 #饮食`,category:`饮食`,style:`instagram`,author:`饮饮Anson`,authorAvatar:`🧋`,likes:0,commentsCount:33,createdAt:`2026-09-20T12:00:00+08:00`,tags:[`茶饮`,`少甜`,`打卡`],coverEmoji:`🧋`,gradient:`linear-gradient(135deg, #9a3412, #fdba74)`},{id:`p43`,title:`转季衣柜整理｜玄关小筐救命衣架👕`,body:`天气忽冷忽热，玄关放个「薄外套筐」出入超方便。

还有：口罩、钥匙、八达通一格一物。
有冇康城屋友收纳好物？留言交换～收藏下次用！

#收纳 #转季 #生活`,category:`生活`,style:`xiaohongshu`,author:`整理控Ada`,authorAvatar:`🧺`,likes:0,commentsCount:28,createdAt:`2026-09-20T10:25:00+08:00`,tags:[`收纳`,`转季`,`玄关`],coverEmoji:`🧥`,gradient:`linear-gradient(135deg, #10b981, #a7f3d0)`},{id:`p44`,title:`社区投票｜今晚食乜好？四选一`,body:`开餐困难户集合！你哋会点选？

A 🍜 面／粉
B 🥗 沙律轻食
C 🍛 东南亚
D 🍱 自己煮

留言字母＋理由。示范互动帖 · 玩下啦！

#投票 #今晚食乜 #饮食`,category:`饮食`,style:`facebook`,author:`开餐主持人阿辉`,authorAvatar:`🎲`,likes:0,commentsCount:96,createdAt:`2026-09-20T09:10:00+08:00`,tags:[`投票`,`晚饭`,`互动`],coverEmoji:`🍽️`,gradient:`linear-gradient(135deg, #c026d3, #f0abfc)`},{id:`p01`,title:`康城新手入住指南｜屋苑 × 商场 × 港铁一把过`,body:`搬嚟日出康城第三個月，終於理清「邊度買嘢最方便」😌

📍 港鐵康城站出閘直入 The LOHAS，supermarket／銀行／診所一條龍
📦 收包裹：建議用商場自取櫃，雨天唔使落地下大堂等
🚌 週末去坑口／將軍澳站，A／B 出口行人天橋超順

Tips：
1️⃣ 平日早上 8 點前出入，升降機比較快
2️⃣ 休閒海旁日落前 30 分鐘最靚，記得帶外套～
3️⃣ 鄰里群組問到先買大件傢俬，好多二手盤

#康城生活 #LOHASPark #將軍澳`,category:`生活`,style:`xiaohongshu`,author:`康城小林`,authorAvatar:`🌿`,likes:0,commentsCount:23,createdAt:`2026-09-18T09:30:00+08:00`,tags:[`新手`,`交通`,`屋苑`],coverEmoji:`🏠`,gradient:`linear-gradient(135deg, #0d9488, #5eead4)`},{id:`p02`,title:`Weekend at LOHAS ✨`,body:`Saturday morning coffee → waterfront stroll → The LOHAS brunch.
Living in LOHAS Park hits different when the sea breeze is this soft 🌊

港鐵康城站 3 分鐘到海旁，真係「出街就放假」。

#LOHASPark #TseungKwanO #康城生活圈 #WeekendVibes #HKLife`,category:`生活`,style:`instagram`,author:`Mika.TKO`,authorAvatar:`✨`,likes:0,commentsCount:18,createdAt:`2026-09-16T11:00:00+08:00`,tags:[`週末`,`打卡`,`海旁`],coverEmoji:`☕`,gradient:`linear-gradient(135deg, #6366f1, #a78bfa)`,mediaType:`video`,videoScriptId:`v02-weekend-lohas`,videoSrc:`videos/demo-waterfront.mp4`},{id:`p03`,title:`問吓各位鄰居：寵物美容／沖涼有冇推介？`,body:`大家好，我住 Phase 附近，養咗隻中型犬。想問吓康城／將軍澳區有冇口碑好嘅寵物沖涼或美容店？

理想係：
• 可以預約、唔使排太耐
• 對敏感皮膚比較小心
• 最好近港鐵康城站或 The LOHAS 一帶

如果有價錢同體驗可以一齊分享，多謝各位！🙏

（示範帖 · 社區互助問答）`,category:`生活`,style:`facebook`,author:`阿Dee住康城`,authorAvatar:`🐶`,likes:0,commentsCount:31,createdAt:`2026-09-14T19:20:00+08:00`,tags:[`寵物`,`問答`,`鄰居`],coverEmoji:`🐾`,gradient:`linear-gradient(135deg, #f59e0b, #fcd34d)`},{id:`p04`,title:`收納小技巧｜細單位都唔亂`,body:`屋企唔大，但想放得落又靚👀

💡 玄關：掛鈎 + 矮櫃，鎖匙／口罩一攞就走
💡 廚房：磁吸刀架慳位
💡 露台：防水膠箱放雨具，颱風前檢查一次就夠

有冇康城屋友一齊分享收納好物？留言交換～

#收納 #康城屋企 #生活hack`,category:`生活`,style:`xiaohongshu`,author:`整理控Ada`,authorAvatar:`📦`,likes:0,commentsCount:14,createdAt:`2026-09-12T15:45:00+08:00`,tags:[`收納`,`傢俬`,`tips`],coverEmoji:`🪴`,gradient:`linear-gradient(135deg, #10b981, #6ee7b7)`},{id:`p05`,title:`康城晚間保安／出入體驗分享（社區討論）`,body:`想開個輕鬆討論：大家平日返工返學夜啲，對屋苑大堂同商場接駁有冇特別感受？

我自己感覺：
1. 港鐵尾班車時段人流仍然可控
2. 商場部分通道夜晚會較暗，建議行光猛啲嗰邊
3. 訪客預約系統用熟咗就好方便

歡迎正面分享經驗，一齊令社區資訊更透明。唔好人身攻擊，多謝合作 🙌

#康城生活圈 #社區安全`,category:`生活`,style:`facebook`,author:`夜歸人Jason`,authorAvatar:`🌙`,likes:0,commentsCount:27,createdAt:`2026-09-10T21:10:00+08:00`,tags:[`安全`,`出入`,`討論`],coverEmoji:`🔐`,gradient:`linear-gradient(135deg, #334155, #64748b)`},{id:`p06`,title:`The LOHAS 附近診所資訊整理（示範）`,body:`整理咗一啲「地點／營業時間查詢方向」畀住戶參考📍

🏥 The LOHAS／康城站一帶有多間 orthodontics、家庭醫學、物理治療 orthopaedic 相關 orthotics… 等等 orthodontics wait — 即係：
• 家庭醫生／普通科
• 牙科
• 物理治療

⚠️ 重要：本帖只係社區資訊示意，唔係醫療建議。求診前請自行核實診所資料、預約同專業資格。如有緊急情況請致電 999。

有鄰居想補充「邊間容易預約」可以留言～`,category:`医疗`,style:`facebook`,author:`資訊整理員Kay`,authorAvatar:`🏥`,likes:0,commentsCount:19,createdAt:`2026-09-17T10:00:00+08:00`,tags:[`診所`,`資訊`,`預約`],coverEmoji:`🩺`,gradient:`linear-gradient(135deg, #0284c7, #7dd3fc)`,disclaimer:`示範內容 · 非醫療建議。請自行核實診所資料；緊急請致電 999。`},{id:`p07`,title:`流感季節小提醒（社區貼士）`,body:`天氣轉涼，康城商場人流多，想分享幾個「生活層面」小提醒～

🧼 返屋企先洗手
😷 人多時段可按需要戴口罩
💧 多飲水、瞓夠

⚠️ 以上唔係診斷或治療建議。如有發燒、持續不適，請諮詢合資格醫生或到急症室。本帖由 AI 生成示意。

#健康生活 #康城 #流感季節`,category:`医疗`,style:`xiaohongshu`,author:`健康鄰居May`,authorAvatar:`💊`,likes:0,commentsCount:12,createdAt:`2026-09-15T08:30:00+08:00`,tags:[`健康`,`貼士`,`季節`],coverEmoji:`🌡️`,gradient:`linear-gradient(135deg, #dc2626, #fca5a5)`,mediaType:`video`,videoScriptId:`v07-flu-season-tips`,videoSrc:`videos/demo-clinic-info.mp4`,disclaimer:`非醫療建議 · 僅供社區生活參考。`},{id:`p08`,title:`Looking for physio near LOHAS Park 💪`,body:`Anyone tried physio or sports massage around The LOHAS / 康城站?

I need general mobility care after desk work — not an emergency.
歡迎用中文留言推介（診所名 + 大致價錢範圍即可）。

⚠️ Demo post · Not medical advice. Please verify credentials yourself.

#LOHASPark #Physio #將軍澳 #康城生活圈`,category:`医疗`,style:`instagram`,author:`Ken.run.tko`,authorAvatar:`🏃`,likes:0,commentsCount:16,createdAt:`2026-09-13T17:00:00+08:00`,tags:[`物理治療`,`問答`,`運動`],coverEmoji:`🦴`,gradient:`linear-gradient(135deg, #7c3aed, #c4b5fd)`,disclaimer:`示範帖 · 非醫療建議。`},{id:`p09`,title:`帶小朋友睇普通科：預約心得分享`,body:`小朋友發燒嗰晚好慌，想同區內家長分享「流程向」經驗（非處方）：

1. 先睇診所網上／電話是否接受即日 pediatrics wait — 即日門診
2. 準備：體溫記錄、過敏史、保險卡
3. The LOHAS 一帶平日白天較易約；週末要早啲打

再次強調：我唔係醫護人員，只係家長經驗分享。嚴重或持續症狀請立即求醫。🙏

#親子 #康城家長 #診所`,category:`医疗`,style:`facebook`,author:`兩孩爸Ben`,authorAvatar:`👨‍👧‍👦`,likes:0,commentsCount:34,createdAt:`2026-09-11T14:20:00+08:00`,tags:[`親子`,`普通科`,`預約`],coverEmoji:`👶`,gradient:`linear-gradient(135deg, #ea580c, #fdba74)`,disclaimer:`家長經驗分享 · 非醫療建議。緊急請求醫或致電 999。`},{id:`p10`,title:`牙科洗牙價錢範圍（鄰居交流）`,body:`想問吓康城／將軍澳洗牙大概幾錢？聽講商場內同街外差唔少～

方便嘅話可以講：
• 大概價位（例如 $xxx–$xxx）
• 包唔包 X-ray
• 要唔要提早好耐預約

⚠️ 本帖只收集社區經驗，唔構成任何牙科建議。選擇診所請自行判斷。`,category:`医疗`,style:`xiaohongshu`,author:`笑容管理Irene`,authorAvatar:`😁`,likes:0,commentsCount:22,createdAt:`2026-09-09T16:40:00+08:00`,tags:[`牙科`,`價錢`,`問答`],coverEmoji:`🦷`,gradient:`linear-gradient(135deg, #0891b2, #67e8f9)`,disclaimer:`社區經驗交流 · 非牙科／醫療建議。`},{id:`p11`,title:`The LOHAS 美食地圖｜一個人食都開心`,body:`一個人返工夜晚，唔想煮又唔想太遠～整理咗幾類選擇🍜

🥗 輕食／沙律：商場高層幾間氣氛舒服
🍜 拉麵／丼：午饭時段要避峰
🧋 茶飲：海旁方向行出去風大啲，冬天要着多件

個人最愛：坐近落地玻璃位睇住天色轉暗，好治癒✨

有冇隱藏小店？留言話我知！

#康城美食 #TheLOHAS #一人食`,category:`饮食`,style:`xiaohongshu`,author:`夜食少女Yuki`,authorAvatar:`🍜`,likes:0,commentsCount:41,createdAt:`2026-09-19T12:15:00+08:00`,tags:[`美食`,`商場`,`一人食`],coverEmoji:`🍱`,gradient:`linear-gradient(135deg, #e11d48, #fb7185)`,mediaType:`video`,videoScriptId:`v11-lohas-food-map`,videoSrc:`videos/demo-food.mp4`},{id:`p12`,title:`Brunch vibes @ LOHAS 🥑`,body:`Eggs, latte, and sea breeze after shopping at The LOHAS.
康城週末 brunch 真係有排試 ☀️

Save this spot for your next lazy Sunday.

#Brunch #LOHASPark #TheLOHAS #FoodieHK #康城飲食 #TKO`,category:`饮食`,style:`instagram`,author:`foodie.cara`,authorAvatar:`🥑`,likes:0,commentsCount:28,createdAt:`2026-09-18T10:45:00+08:00`,tags:[`brunch`,`打卡`,`週末`],coverEmoji:`🥞`,gradient:`linear-gradient(135deg, #d97706, #fde68a)`},{id:`p13`,title:`鄰居團購意向：有冇人一齊叫晚市外賣？`,body:`想試吓「同座／同層」晚市團購，慳運費又熱啲 🍲

初步諗法：
• 每週固定 1–2 晚
• 用本區常見外賣平台
• 餐單先喺群組投票

有興趣可以留言「+1」同大概樓層範圍（唔使公開單位號碼）。呢個係示範社區活動構想～

#團購 #外賣 #康城鄰居`,category:`饮食`,style:`facebook`,author:`團長阿輝`,authorAvatar:`🛒`,likes:0,commentsCount:38,createdAt:`2026-09-16T18:30:00+08:00`,tags:[`團購`,`外賣`,`鄰居`],coverEmoji:`🥡`,gradient:`linear-gradient(135deg, #c026d3, #e879f9)`},{id:`p14`,title:`超市特價觀察｜週三晚掃貨心得`,body:`住近 The LOHAS 超市真係人生勝利組😆

📌 週三晚肉類／急凍有時會減
📌 麵包區臨近收舖前值得行多轉
📌 自有品牌日用品通常夠用

記住：價錢日日變，以當場標價為準～

#超市 #慳錢 #康城生活`,category:`饮食`,style:`xiaohongshu`,author:`慳家主婦Lisa`,authorAvatar:`🧾`,likes:0,commentsCount:25,createdAt:`2026-09-14T20:00:00+08:00`,tags:[`超市`,`特價`,`tips`],coverEmoji:`🛒`,gradient:`linear-gradient(135deg, #059669, #34d399)`},{id:`p15`,title:`尋找正宗泰式／越南粉：康城站步行範圍`,body:`大家好！最近好想食越南粉同泰式，想問吓：

1. 港鐵康城站步行 10 分鐘內有冇穩陣選擇？
2. 定係要搭一站去坑口／將軍澳比較好？

歡迎附上店名同「你點解鍾意」（味道／份量／價錢）。多謝晒！🙏

#飲食推介 #東南亞菜 #將軍澳`,category:`饮食`,style:`facebook`,author:`吃貨Tom`,authorAvatar:`🌶️`,likes:0,commentsCount:29,createdAt:`2026-09-12T13:10:00+08:00`,tags:[`越南粉`,`泰式`,`推介`],coverEmoji:`🍛`,gradient:`linear-gradient(135deg, #b45309, #fbbf24)`},{id:`p16`,title:`海旁日落路線｜康城最治癒半小時`,body:`每逢天氣好就會落海旁走走🌅

路線建議（示範）：
康城站 → The LOHAS 海邊方向 → 沿行人徑慢慢行 → 找個石壆坐低影相

📸 黃金時間：日落前 20–40 分鐘
🧥 海風大，薄外套必備
🚫 請帶走垃圾，保護海岸

#海旁 #日落 #康城散步 #LOHAS`,category:`休闲海旁`,style:`xiaohongshu`,author:`日落捕手Sora`,authorAvatar:`🌅`,likes:0,commentsCount:33,createdAt:`2026-09-20T17:50:00+08:00`,tags:[`日落`,`散步`,`海旁`],coverEmoji:`🌊`,gradient:`linear-gradient(135deg, #0369a1, #38bdf8)`,mediaType:`video`,videoScriptId:`v16-sunset-walk`,videoSrc:`videos/demo-waterfront.mp4`},{id:`p17`,title:`Golden hour by the water 🌊✨`,body:`LOHAS Park waterfront never gets old.
Just me, my playlist, and that Tseung Kwan O skyline glow.

康城海旁 = 免費身心spa。

#GoldenHour #Waterfront #LOHASPark #康城海旁 #HKSunset #MindfulWalk`,category:`休闲海旁`,style:`instagram`,author:`sky.and.salt`,authorAvatar:`🦋`,likes:0,commentsCount:22,createdAt:`2026-09-19T18:20:00+08:00`,tags:[`golden hour`,`海旁`,`放空`],coverEmoji:`🌇`,gradient:`linear-gradient(135deg, #f97316, #fbbf24)`,mediaType:`video`,videoScriptId:`v17-golden-hour`,videoSrc:`videos/demo-waterfront.mp4`},{id:`p18`,title:`週末親子單車／滑板：海旁注意事項`,body:`帶小朋友去海旁玩，想同家長交流一下安全同禮讓：

✅ 行人優先，車速放慢
✅ 頭盔／護具按年齡考慮
✅ 避開繁忙日落打卡位高峰
✅ 留意天氣同突然起風

有冇推薦適合小朋友嘅時段？歡迎分享～一齊令海旁更友善 💛

#親子 #海旁 #單車`,category:`休闲海旁`,style:`facebook`,author:`海旁爸媽Clara`,authorAvatar:`🚲`,likes:0,commentsCount:21,createdAt:`2026-09-17T09:00:00+08:00`,tags:[`親子`,`單車`,`安全`],coverEmoji:`🛹`,gradient:`linear-gradient(135deg, #0f766e, #5eead4)`},{id:`p19`,title:`晨跑路線分享｜海風真係醒神`,body:`晨早 6:45 出發最舒服🏃

路線：屋苑 → 海旁直線 → 折返（大約 5–8km 可調）
音樂：慢歌先，返程先加速
補水：帶小樽就夠，唔使太重

雨後地面濕滑，小心脚步～

有跑友想一齊？留言約假日慢跑（示範社群活動）！

#晨跑 #康城 #海旁運動`,category:`休闲海旁`,style:`xiaohongshu`,author:`RunnerCody`,authorAvatar:`🎧`,likes:0,commentsCount:27,createdAt:`2026-09-15T06:50:00+08:00`,tags:[`晨跑`,`運動`,`路線`],coverEmoji:`🏃‍♂️`,gradient:`linear-gradient(135deg, #4f46e5, #818cf8)`},{id:`p20`,title:`Waterfront picnic idea（簡易版）`,body:`Simple setup: picnic mat, cut fruit, iced tea, and friends.
康城海旁野餐不一定要大陣仗——輕便就最開心 🧺

Please pack out what you pack in. Keep our LOHAS waterfront clean 🌿

#Picnic #LOHASPark #海旁休閒 #Friends #TKOLife`,category:`休闲海旁`,style:`instagram`,author:`picnic.with.jo`,authorAvatar:`🧺`,likes:0,commentsCount:15,createdAt:`2026-09-13T15:30:00+08:00`,tags:[`野餐`,`朋友`,`海旁`],coverEmoji:`🥂`,gradient:`linear-gradient(135deg, #15803d, #86efac)`}];function yr(e){let t=vr.find(t=>t.id===e);if(t)return t;try{let t=localStorage.getItem(`lohas-life-local-posts`);if(!t)return;let n=JSON.parse(t);return Array.isArray(n)?n.find(t=>t.id===e):void 0}catch{return}}function br(){return _r.reduce((e,t)=>(e[t]=vr.filter(e=>e.category===t).length,e),{})}function xr(){return[`xiaohongshu`,`instagram`,`facebook`].reduce((e,t)=>(e[t]=vr.filter(e=>e.style===t).length,e),{})}var Sr=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),j=o(((e,t)=>{t.exports=Sr()}))(),Cr=[`home`,`categories`,`merchants`,`rates`,`why-us`,`me`],wr=[`wa_click`,`copy_inquiry`],Tr=e=>new Promise(t=>setTimeout(t,e));async function Er(e,t,n){let r=e.map(e=>({...e}));for(let e=0;e<r.length;e++){if(n())return;let i=await hr(r[e].key);for(let t=0;i===-429&&t<4&&!n();t++)await Tr(4e3),i=await hr(r[e].key);r[e].value=i,t(r.map(e=>({...e}))),await Tr(450)}}function Dr({title:e,rows:t,sort:n}){let r=n?[...t].sort((e,t)=>(t.value??-2)-(e.value??-2)):t;return(0,j.jsxs)(`div`,{className:`mono-box`,style:{marginBottom:12},children:[(0,j.jsx)(`h3`,{style:{marginTop:0},children:e}),(0,j.jsx)(`table`,{style:{width:`100%`,fontSize:13,borderCollapse:`collapse`},children:(0,j.jsx)(`tbody`,{children:r.map(e=>(0,j.jsxs)(`tr`,{style:{borderTop:`1px solid #e2e8f0`},children:[(0,j.jsx)(`td`,{style:{padding:`4px 0`},children:e.label}),(0,j.jsx)(`td`,{style:{textAlign:`right`,fontVariantNumeric:`tabular-nums`},children:e.value===null?`…`:e.value<0?`錯誤`:e.value})]},e.key))})})]})}function Or(){let e=gr(0),t=gr(1),n=()=>[{label:`今日訪問 (${e})`,key:`d${e}_visits`,value:null},{label:`今日瀏覽頁數`,key:`d${e}_pv`,value:null},{label:`尋日訪問 (${t})`,key:`d${t}_visits`,value:null},{label:`尋日瀏覽頁數`,key:`d${t}_pv`,value:null},{label:`累計訪問（session）`,key:`visits_total`,value:null},{label:`累計瀏覽頁數`,key:`pv_total`,value:null},...Xn.map(e=>({label:`來源 ${e}（累計）`,key:`src_${e}`,value:null})),...Xn.map(t=>({label:`來源 ${t}（今日）`,key:`d${e}_src_${t}`,value:null})),...wr.map(e=>({label:`事件 ${e}（累計）`,key:`evt_${e}`,value:null})),...wr.map(t=>({label:`事件 ${t}（今日）`,key:`d${e}_evt_${t}`,value:null}))],[r,i]=(0,_.useState)(n),[a,o]=(0,_.useState)(null);(0,_.useEffect)(()=>{let e=!1;return Er(n(),i,()=>e),()=>{e=!0}},[]);function s(){let e=[...Cr.map(e=>({label:`頁面 /${e===`home`?``:e}`,key:`pv_${e}`,value:null})),...vr.map(e=>({label:`${e.id} ${e.title.slice(0,18)}`,key:`pv_post_${e.id}`,value:null}))];o(e),Er(e,o,()=>!1)}let c=(e,t)=>r.slice(e,t),l=Xn.length,u=wr.length;return(0,j.jsxs)(`div`,{className:`page`,children:[(0,j.jsxs)(`div`,{className:`detail-header`,style:{margin:`0 -16px 8px`,position:`static`},children:[(0,j.jsx)(A,{to:`/me`,className:`back-btn`,"aria-label":`返回`,children:`←`}),(0,j.jsxs)(`div`,{children:[(0,j.jsx)(`strong`,{children:`訪客統計`}),(0,j.jsx)(`div`,{style:{fontSize:11,color:`#64748b`},children:`Abacus 免費計數 · 香港時間計日`})]})]}),(0,j.jsx)(Dr,{title:`總覽`,rows:c(0,6)}),(0,j.jsx)(Dr,{title:`來源（?src=fb / tg / xhs）`,rows:c(6,6+2*l)}),(0,j.jsx)(Dr,{title:`商戶 CTA 事件`,rows:c(6+2*l,6+2*l+2*u)}),a?(0,j.jsx)(Dr,{title:`每頁／每帖瀏覽（累計）`,rows:a,sort:!0}):(0,j.jsx)(`button`,{type:`button`,className:`btn ghost`,onClick:s,children:`載入每頁／每帖瀏覽（約 30 秒）`}),(0,j.jsxs)(`p`,{style:{fontSize:12,color:`#64748b`,marginTop:12},children:[`自己瀏覽唔想計數：開一次網址加 `,(0,j.jsx)(`code`,{children:`?notrack=1`}),`（同一瀏覽器永久唔計，`,(0,j.jsx)(`code`,{children:`?notrack=0`}),` 取消）。`]})]})}function kr({onCompose:e}){return(0,j.jsxs)(`nav`,{className:`tabbar-3`,"aria-label":`主导航`,children:[(0,j.jsxs)(Ln,{to:`/`,end:!0,className:({isActive:e})=>`tab${e?` active`:``}`,children:[(0,j.jsx)(`span`,{className:`icon`,children:`🏠`}),(0,j.jsx)(`span`,{children:`动态`})]}),(0,j.jsxs)(`button`,{type:`button`,className:`tab tab-compose`,onClick:e,"aria-label":`发帖`,children:[(0,j.jsx)(`span`,{className:`compose-fab`,children:`＋`}),(0,j.jsx)(`span`,{className:`label`,children:`发帖`})]}),(0,j.jsxs)(Ln,{to:`/me`,className:({isActive:e})=>`tab${e?` active`:``}`,children:[(0,j.jsx)(`span`,{className:`icon`,children:`👤`}),(0,j.jsx)(`span`,{children:`我的`})]})]})}function Ar({open:e,onClose:t,onSubmit:n}){let[r,i]=(0,_.useState)(``),[a,o]=(0,_.useState)(``),[s,c]=(0,_.useState)(`生活`);return e?(0,j.jsx)(`div`,{className:`sheet-backdrop`,onClick:t,children:(0,j.jsxs)(`div`,{className:`sheet`,onClick:e=>e.stopPropagation(),children:[(0,j.jsx)(`div`,{className:`sheet-handle`}),(0,j.jsx)(`h2`,{children:`发帖`}),(0,j.jsx)(`p`,{className:`hint`,children:`本地示范 · 不会上传服务器 · 刷新后消失`}),(0,j.jsx)(`p`,{className:`hint login-hint`,children:`🔐 登录后可同步发帖同收藏（即将开放）`}),(0,j.jsxs)(`div`,{className:`field`,children:[(0,j.jsx)(`label`,{children:`分类`}),(0,j.jsx)(`select`,{value:s,onChange:e=>c(e.target.value),children:_r.map(e=>(0,j.jsx)(`option`,{value:e,children:e},e))})]}),(0,j.jsxs)(`div`,{className:`field`,children:[(0,j.jsx)(`label`,{children:`标题`}),(0,j.jsx)(`input`,{value:r,onChange:e=>i(e.target.value),placeholder:`分享康城生活…`,maxLength:80})]}),(0,j.jsxs)(`div`,{className:`field`,children:[(0,j.jsx)(`label`,{children:`内容`}),(0,j.jsx)(`textarea`,{value:a,onChange:e=>o(e.target.value),placeholder:`写点邻居会感兴趣的事… 可加「留言你嘅答案」`})]}),(0,j.jsxs)(`div`,{className:`sheet-actions`,children:[(0,j.jsx)(`button`,{type:`button`,className:`btn ghost`,onClick:t,children:`取消`}),(0,j.jsx)(`button`,{type:`button`,className:`btn primary`,onClick:()=>{r.trim()&&a.trim()&&(n({title:r.trim(),body:a.trim(),category:s}),i(``),o(``),c(`生活`))},children:`发布（本地）`})]})]})}):null}var jr=`lohas-life-local-posts`;function Mr(){try{let e=localStorage.getItem(jr);if(!e)return[];let t=JSON.parse(e);return Array.isArray(t)?t:[]}catch{return[]}}function Nr(e){localStorage.setItem(jr,JSON.stringify(e))}function Pr(e){let t=[e,...Mr().filter(t=>t.id!==e.id)];return Nr(t),t}function Fr(e,t=72){let n=e.body||``,r=n.match(/❓[^\n]+/);return r?n=r[0].replace(/^❓\s*/,``).trim():(n=n.split(/✅\s*答案/)[0],n=n.replace(/\s+/g,` `).trim()),n=n.replace(/\s+/g,` `).trim(),n.length<=t?n:`${n.slice(0,t).trim()}…`}function Ir(e){return e.title.includes(`今日問題`)||e.title.includes(`今日问题`)||e.body.includes(`❓`)||/[ABC]\s*[^／\n]{0,40}[／/]/.test(e.body)}function Lr(e){let t=(e.body.split(`
`).map(e=>e.trim()).find(e=>/A\s+.+[／/].*B/.test(e)||/留言.*A\s/.test(e))||``).replace(/^.*?(?=A\s)/,``).split(/[／/]/).map(e=>e.trim()).filter(Boolean),n=[];for(let e of t){let t=e.match(/^([ABC])\s*[.、:：]?\s*(.+)$/);t&&n.push({key:t[1],label:t[2].replace(/🙋/g,``).trim()})}return n.length>=2?n.slice(0,3):[{key:`A`,label:`同意／会`},{key:`B`,label:`唔同意／唔会`},{key:`C`,label:`睇情况`}]}var Rr=`lohas-life-post-votes`,zr=`lohas-life-post-replies`;function Br(e){try{let t=localStorage.getItem(Rr);if(!t)return null;let n=JSON.parse(t)[e];return n===`A`||n===`B`||n===`C`?n:null}catch{return null}}function Vr(e,t){let n={};try{n=JSON.parse(localStorage.getItem(Rr)||`{}`)}catch{n={}}n[e]=t,localStorage.setItem(Rr,JSON.stringify(n))}function Hr(e){let t={A:0,B:0,C:0};try{let n=localStorage.getItem(Rr);if(!n)return t;let r=JSON.parse(n)[e];(r===`A`||r===`B`||r===`C`)&&(t[r]=1)}catch{}return t}function Ur(e){try{let t=localStorage.getItem(zr);if(!t)return[];let n=JSON.parse(t);return Array.isArray(n[e])?n[e]:[]}catch{return[]}}function Wr(e,t){let n={};try{n=JSON.parse(localStorage.getItem(zr)||`{}`)}catch{n={}}let r=[{id:`r-${Date.now()}`,text:t,createdAt:new Date().toISOString()},...n[e]||[]];return n[e]=r,localStorage.setItem(zr,JSON.stringify(n)),r}function Gr(e){return new Date(e).toLocaleString(`zh-HK`,{month:`numeric`,day:`numeric`,hour:`2-digit`,minute:`2-digit`,timeZone:`Asia/Shanghai`})}function Kr({post:e}){let t=e.mediaType===`video`,n=Ir(e)?`睇答案 · 投票`:t?`睇短视频`:`睇全文`;return(0,j.jsxs)(A,{to:`/post/${e.id}`,className:`forum-card`,children:[(0,j.jsxs)(`div`,{className:`post-cover`,style:{background:e.gradient},children:[(0,j.jsx)(`span`,{className:`emoji`,children:t?`▶️`:e.coverEmoji}),(0,j.jsx)(`span`,{className:`style-pill`,children:t?`短视频`:e.category})]}),(0,j.jsxs)(`div`,{className:`post-body`,children:[(0,j.jsxs)(`div`,{className:`post-meta`,children:[(0,j.jsx)(`div`,{className:`avatar`,children:e.authorAvatar}),(0,j.jsxs)(`div`,{className:`meta-text`,children:[(0,j.jsx)(`div`,{className:`author`,children:e.author}),(0,j.jsxs)(`div`,{className:`time`,children:[Gr(e.createdAt),` · HKT`]})]}),(0,j.jsx)(`span`,{className:`cat-tag`,children:e.category})]}),(0,j.jsxs)(`h3`,{className:`post-title`,children:[t?`🎬 `:``,e.title]}),(0,j.jsx)(`p`,{className:`post-excerpt`,children:Fr(e)}),(0,j.jsxs)(`div`,{className:`post-stats`,children:[(0,j.jsxs)(`span`,{className:`forum-cta`,children:[n,` →`]}),(0,j.jsxs)(`span`,{className:`stat-quiet`,children:[`💬 `,e.commentsCount||`留言`]})]})]})]})}var qr=`https://data.weather.gov.hk/weatherAPI/opendata/weather.php`,Jr=`https://www.hko.gov.hk/tc/`,Yr=`將軍澳`,Xr=[`日`,`一`,`二`,`三`,`四`,`五`,`六`];function Zr(){let e=new Date(Date.now()+288e5);return{m:e.getUTCMonth()+1,day:e.getUTCDate(),w:e.getUTCDay()}}function Qr(e){return e?e===50?`☀️`:e===51||e===52?`🌤️`:e===53||e===54?`🌦️`:e===60?`☁️`:e===61?`🌥️`:e>=62&&e<=64?`🌧️`:e===65?`⛈️`:e>=70&&e<=77?`🌙`:e===80?`💨`:e===83||e===84||e===85?`🌫️`:e===90||e===91?`🥵`:e===92||e===93?`🥶`:`🌤️`:`🌤️`}function $r(e){return e.type?e.type.length<=3?`${e.type}${e.name}`:e.type:e.name}async function ei(e){try{let t=await fetch(`${qr}?dataType=${e}&lang=tc`,{credentials:`omit`});return t.ok?await t.json():null}catch{return null}}function ti({compact:e=!1}={}){let{m:t,day:n,w:r}=Zr(),[i,a]=(0,_.useState)(null),[o,s]=(0,_.useState)(!1),[c,l]=(0,_.useState)(!1);return(0,_.useEffect)(()=>{let e=!1;return(async()=>{let[t,n,r,i]=await Promise.all([ei(`rhrread`),ei(`fnd`),ei(`flw`),ei(`warnsum`)]);if(e)return;if(!t&&!n&&!r){s(!0);return}let o=t?.temperature?.data??[],c=o.find(e=>e.place===Yr)??o.find(e=>e.place===`香港天文台`)??o[0];a({temp:c,rh:t?.humidity?.data?.[0]?.value,icon:t?.icon?.[0],days:(n?.weatherForecast??[]).slice(0,3),flw:r??void 0,warnings:i?Object.values(i).filter(e=>e?.actionCode!==`CANCEL`).map($r):[]})})(),()=>{e=!0}},[]),e?(0,j.jsx)(`section`,{className:`wx-strip wx-compact`,"aria-label":`今日日期及天氣`,children:(0,j.jsxs)(`div`,{className:`wx-row`,children:[(0,j.jsxs)(`span`,{className:`wx-date`,children:[t,`月`,n,`日 星期`,Xr[r]]}),i?.temp&&(0,j.jsxs)(`span`,{className:`wx-now`,children:[Qr(i.icon),` `,i.temp.value,`°`,typeof i.rh==`number`&&(0,j.jsxs)(`span`,{className:`wx-dim`,children:[` · 濕度 `,i.rh,`%`]})]}),!i&&!o&&(0,j.jsx)(`span`,{className:`wx-dim`,children:`天氣載入中…`}),o&&(0,j.jsx)(`a`,{className:`wx-link`,href:Jr,target:`_blank`,rel:`noopener noreferrer`,children:`天文台 →`}),i&&i.warnings.length>0&&(0,j.jsxs)(`span`,{className:`wx-warn`,children:[`⚠️ `,i.warnings[0]]})]})}):(0,j.jsxs)(`section`,{className:`wx-strip`,"aria-label":`今日日期及天氣`,children:[(0,j.jsxs)(`div`,{className:`wx-row`,children:[(0,j.jsxs)(`span`,{className:`wx-date`,children:[t,`月`,n,`日 星期`,Xr[r]]}),i?.temp&&(0,j.jsxs)(`span`,{className:`wx-now`,children:[Qr(i.icon),` `,i.temp.place,` `,i.temp.value,`°`,typeof i.rh==`number`&&(0,j.jsxs)(`span`,{className:`wx-dim`,children:[` · 濕度 `,i.rh,`%`]})]}),!i&&!o&&(0,j.jsx)(`span`,{className:`wx-dim`,children:`天氣載入中…`}),o&&(0,j.jsx)(`a`,{className:`wx-link`,href:Jr,target:`_blank`,rel:`noopener noreferrer`,children:`睇天文台天氣 →`})]}),i&&i.warnings.length>0&&(0,j.jsx)(`div`,{className:`wx-warns`,children:i.warnings.map(e=>(0,j.jsxs)(`span`,{className:`wx-warn`,children:[`⚠️ `,e]},e))}),i?.flw?.forecastDesc&&(0,j.jsxs)(`button`,{type:`button`,className:`wx-flw${c?` open`:``}`,onClick:()=>l(e=>!e),children:[(0,j.jsxs)(`strong`,{children:[(i.flw.forecastPeriod||`天氣預測`).replace(`本港地區`,``),`：`]}),i.flw.forecastDesc]}),i&&i.days.length>0&&(0,j.jsx)(`div`,{className:`wx-days`,children:i.days.map(e=>(0,j.jsxs)(`div`,{className:`wx-day`,title:`${e.forecastWeather} ${e.forecastWind}`,children:[(0,j.jsxs)(`span`,{className:`wx-dim`,children:[Number(e.forecastDate.slice(4,6)),`/`,Number(e.forecastDate.slice(6,8)),` `,e.week.replace(`星期`,`週`)]}),(0,j.jsx)(`span`,{className:`wx-day-ico`,children:Qr(e.ForecastIcon)}),(0,j.jsxs)(`span`,{children:[e.forecastMintemp.value,`–`,e.forecastMaxtemp.value,`°`]}),e.PSR&&(0,j.jsxs)(`span`,{className:`wx-dim`,children:[`降雨 `,e.PSR]})]},e.forecastDate))}),(0,j.jsxs)(`div`,{className:`wx-credit`,children:[`資料來源：`,(0,j.jsx)(`a`,{href:Jr,target:`_blank`,rel:`noopener noreferrer`,children:`香港天文台`})]})]})}var ni=`85244361681`,ri=`康城生活圈`,ii=`日出康城生活社区 · 非官方`,ai=[{id:`feed7`,label:`信息流 7 日`},{id:`pin7`,label:`置顶 7 日`},{id:`monthly`,label:`月费露出`},{id:`undecided`,label:`未定`}];function oi(e){return[`你好，我想了解「${ri}」商戶試投合作。`,e?.shopName?`店名：${e.shopName}`:``,e?.name?`聯絡人：${e.name}`:``,e?.phone?`WhatsApp／電話：${e.phone}`:``,e?.category?`類別：${e.category}`:``,e?.trial?`想試投：${e.trial}`:``,e?.notes?`備註：${e.notes}`:``,`想知信息流／置頂／月費露出示範價同檔期，謝謝！`].filter(Boolean).join(`
`)}function si(e){return`https://wa.me/${ni.trim()}?text=${encodeURIComponent(e||oi())}`}function ci(e,t){return null}var li=`lohas-life-merchant-leads`;function ui(){try{let e=localStorage.getItem(li);if(!e)return[];let t=JSON.parse(e);return Array.isArray(t)?t:[]}catch{return[]}}function di(e){let t=[e,...ui()].slice(0,50);localStorage.setItem(li,JSON.stringify(t))}var fi=[{id:`native`,name:`信息流合作卡`,period:`7 日`,price:`HK$800–2,500`,note:`Feed 插入原生廣告位`},{id:`pin`,name:`置頂推廣`,period:`7 日`,price:`HK$1,200–3,800`,note:`帖子置頂 +「推廣」標`},{id:`monthly`,name:`商戶月費露出`,period:`30 日`,price:`HK$2,000–6,000`,note:`商戶 Tab 精選位`},{id:`video`,name:`短視頻商戶套餐`,period:`單條起`,price:`由 HK$1,500`,note:`15–45 秒口播 + 發布`},{id:`sponsor`,name:`活動贊助`,period:`單次活動`,price:`由 HK$3,500`,note:`海旁／市集贊助卡`}],pi=[`全部`,`短视频`,`生活`,`医疗`,`饮食`,`休闲海旁`];function mi(e){return!!e&&pi.includes(e)}function hi(){let[e,t]=Hn(),n=e.get(`cat`),r=mi(n)?n:`全部`,[i,a]=(0,_.useState)([]);(0,_.useEffect)(()=>{a(Mr());let e=()=>a(Mr());return window.addEventListener(`lohas-local-posts`,e),window.addEventListener(`storage`,e),()=>{window.removeEventListener(`lohas-local-posts`,e),window.removeEventListener(`storage`,e)}},[]);let o=(0,_.useMemo)(()=>[...i,...vr].sort((e,t)=>new Date(t.createdAt).getTime()-new Date(e.createdAt).getTime()),[i]),s=(0,_.useMemo)(()=>o.find(e=>Ir(e)&&!e.id.startsWith(`local-`))??o[0],[o]),c=(0,_.useMemo)(()=>r===`全部`?o:r===`短视频`?o.filter(e=>e.mediaType===`video`):o.filter(e=>e.category===r),[o,r]);function l(e){t(e===`全部`?{}:{cat:e},{replace:!0})}return(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(`header`,{className:`forum-topbar`,children:(0,j.jsx)(`div`,{className:`brand-row`,children:(0,j.jsxs)(`div`,{className:`brand`,children:[(0,j.jsx)(`div`,{className:`brand-mark`,children:`🏝`}),(0,j.jsxs)(`div`,{children:[(0,j.jsx)(`h1`,{children:`康城生活圈`}),(0,j.jsx)(`p`,{className:`forum-sub`,children:ii})]})]})})}),(0,j.jsx)(ti,{compact:!0}),(0,j.jsxs)(`div`,{className:`forum-compliance`,role:`note`,children:[(0,j.jsx)(`span`,{className:`dot`,"aria-hidden":!0}),(0,j.jsx)(`span`,{children:`示范社区 · 内容示意 · 非官方屋苑频道 · 答案喺帖入面睇`})]}),s&&(0,j.jsxs)(`section`,{className:`fresh-strip`,"aria-label":`今日问题`,children:[(0,j.jsxs)(`div`,{className:`fresh-strip-head`,children:[(0,j.jsx)(`strong`,{children:`今日問題`}),(0,j.jsx)(`span`,{children:`点入去睇答案 · 可本机投票`})]}),(0,j.jsx)(`div`,{className:`fresh-jumps`,children:(0,j.jsxs)(A,{to:`/post/${s.id}`,className:`fresh-chip`,children:[s.coverEmoji,` `,s.title.replace(/^今日問題｜/,``)]})})]}),(0,j.jsx)(`div`,{className:`forum-chips`,role:`tablist`,"aria-label":`分类`,children:pi.map(e=>(0,j.jsx)(`button`,{type:`button`,role:`tab`,"aria-selected":r===e,className:`forum-chip${r===e?` active`:``}`,onClick:()=>l(e),children:e===`短视频`?`🎬 短视频`:e},e))}),(0,j.jsxs)(`div`,{className:`forum-feed`,children:[c.length===0&&(0,j.jsx)(`div`,{className:`empty`,children:`呢个分类暂时未有帖子`}),c.map(e=>(0,j.jsx)(Kr,{post:e},e.id))]})]})}var gi={生活:[{id:`c-life-1`,author:`邻居阿怡`,avatar:`😊`,text:`太真实了哈哈，我哋楼都一样！留言支持～`,createdAt:`2026-09-22T12:10:00+08:00`,likes:0},{id:`c-life-2`,author:`Phase住客Ken`,avatar:`🏠`,text:`收藏咗，下次搬屋用得着。有冇人一齐倾二手交收位？`,createdAt:`2026-09-22T10:40:00+08:00`,likes:0},{id:`c-life-3`,author:`晚归人Jo`,avatar:`🌃`,text:`我选夜晚！海旁吹完风先返屋企最爽。`,createdAt:`2026-09-21T21:05:00+08:00`,likes:0},{id:`c-life-4`,author:`细路妈Bea`,avatar:`🧸`,text:`亲子行程好实用，我哋上週末就咁玩～`,createdAt:`2026-09-21T16:20:00+08:00`,likes:0}],饮食:[{id:`c-food-1`,author:`吃货Tom`,avatar:`🌶️`,text:`宵夜清单收咗！我投 B 打包返屋企 😂`,createdAt:`2026-09-22T18:05:00+08:00`,likes:0},{id:`c-food-2`,author:`Brunch女Elle`,avatar:`🥞`,text:`週末真係要提早到，唔系排到肚饿。`,createdAt:`2026-09-22T15:00:00+08:00`,likes:0},{id:`c-food-3`,author:`甜牙Momo`,avatar:`🧁`,text:`芝士派举手！！下次约打卡～`,createdAt:`2026-09-22T11:30:00+08:00`,likes:0},{id:`c-food-4`,author:`独食Yuki`,avatar:`🥗`,text:`一人食窗边位最啱睇海，完全唔尴尬。`,createdAt:`2026-09-21T20:10:00+08:00`,likes:0}],休闲海旁:[{id:`c-sea-1`,author:`日落捕手Sora`,avatar:`🌅`,text:`第二角度影人像真係绝，多谢分享！`,createdAt:`2026-09-22T17:40:00+08:00`,likes:0},{id:`c-sea-2`,author:`骑行阿辉`,avatar:`🚲`,text:`黄昏骑最靓，记得行人优先呀各位。`,createdAt:`2026-09-21T19:00:00+08:00`,likes:0},{id:`c-sea-3`,author:`狗奴Sam`,avatar:`🦮`,text:`朝早放风人少好多，狗狗都开心～`,createdAt:`2026-09-21T08:30:00+08:00`,likes:0},{id:`c-sea-4`,author:`短视频阿禾`,avatar:`🎥`,text:`口播第二句最好用，已拍一条 demo！`,createdAt:`2026-09-20T18:15:00+08:00`,likes:0}],医疗:[{id:`c-med-1`,author:`家长Ben`,avatar:`👨‍👧‍👦`,text:`预约流程整理得好清楚，已收藏。自己会再核实地点同时间。`,createdAt:`2026-09-22T12:00:00+08:00`,likes:0},{id:`c-med-2`,author:`资讯读者May`,avatar:`😷`,text:`提醒得好：呢啲只系生活资讯，唔好当医疗建议。`,createdAt:`2026-09-21T15:45:00+08:00`,likes:0},{id:`c-med-3`,author:`邻居Irene`,avatar:`😁`,text:`OTC 睇标籤真係好重要，多谢科普。`,createdAt:`2026-09-20T19:20:00+08:00`,likes:0}]};function _i(e,t,n){let r=gi[t],i=n??2+e.charCodeAt(e.length-1)%3,a=e.charCodeAt(1)%r.length,o=[];for(let t=0;t<Math.min(i,r.length);t++){let n=r[(a+t)%r.length];o.push({...n,id:`${e}-${n.id}`})}return o}var vi={xiaohongshu:`小红书风`,instagram:`Instagram 风`,facebook:`Facebook 社区风`},yi=`lohas-life-liked-posts`;function bi(){try{let e=localStorage.getItem(yi);if(!e)return new Set;let t=JSON.parse(e);return new Set(Array.isArray(t)?t:[])}catch{return new Set}}function xi(e){localStorage.setItem(yi,JSON.stringify([...e]))}function Si(){let{id:e}=Tt(),t=e?yr(e):void 0,[n,r]=(0,_.useState)(!1),[i,a]=(0,_.useState)(!1),[o,s]=(0,_.useState)(0),[c,l]=(0,_.useState)(null),[u,d]=(0,_.useState)(null),[f,p]=(0,_.useState)({A:0,B:0,C:0}),[m,h]=(0,_.useState)([]),[g,v]=(0,_.useState)(``);(0,_.useEffect)(()=>{if(!t)return;let e=bi();a(e.has(t.id)),s(+!!e.has(t.id)),d(Br(t.id)),p(Hr(t.id)),h(Ur(t.id))},[t?.id]);let y=(0,_.useMemo)(()=>t?_i(t.id,t.category):[],[t]),b=(0,_.useMemo)(()=>t?Lr(t):[],[t]),ee=t?Ir(t):!1;if(!t)return(0,j.jsxs)(`div`,{className:`page forum-detail`,children:[(0,j.jsx)(A,{to:`/`,className:`back-btn`,style:{display:`inline-grid`,placeItems:`center`},children:`←`}),(0,j.jsx)(`div`,{className:`empty`,children:`找不到呢篇帖子`})]});let te=t.videoSrc?`/lohas-life-forum/${t.videoSrc}`:void 0;async function ne(){let e=`${window.location.origin}${window.location.pathname}#/post/${t.id}`;try{await navigator.clipboard.writeText(e),r(!0),setTimeout(()=>r(!1),2e3)}catch{window.prompt(`请手动复制以下链接：`,e)}}function re(){let e=t.id,n=bi();n.has(e)?(n.delete(e),a(!1),s(0)):(n.add(e),a(!0),s(1),l(`已点赞（存本机）· 登录后可同步收藏（即将）`),setTimeout(()=>l(null),2200)),xi(n)}function x(e){Vr(t.id,e),d(e),p(Hr(t.id)),l(`已投票（存本机）· 登录后可同步（即将）`),setTimeout(()=>l(null),2e3)}function ie(){let e=g.trim();if(!e)return;let n=Wr(t.id,e);h(n),v(``),l(`已回复（存本机）· 登录后可同步（即将）`),setTimeout(()=>l(null),2e3)}return(0,j.jsxs)(`div`,{className:`forum-detail`,children:[(0,j.jsxs)(`div`,{className:`detail-header`,children:[(0,j.jsx)(A,{to:`/`,className:`back-btn`,style:{display:`grid`,placeItems:`center`},children:`←`}),(0,j.jsx)(`strong`,{style:{fontSize:14},children:`帖子详情`})]}),(0,j.jsx)(`div`,{className:`detail-cover`,style:{background:t.gradient},children:t.coverEmoji}),(0,j.jsxs)(`div`,{className:`detail-content`,children:[(0,j.jsxs)(`div`,{className:`post-meta`,style:{marginBottom:12},children:[(0,j.jsx)(`div`,{className:`avatar`,children:t.authorAvatar}),(0,j.jsxs)(`div`,{className:`meta-text`,children:[(0,j.jsx)(`div`,{className:`author`,children:t.author}),(0,j.jsxs)(`div`,{className:`time`,children:[new Date(t.createdAt).toLocaleString(`zh-HK`,{timeZone:`Asia/Shanghai`}),` · HKT`]})]}),(0,j.jsx)(`span`,{className:`cat-tag`,children:t.category})]}),t.mediaType===`video`&&(0,j.jsxs)(`div`,{className:`mono-box`,style:{background:`#0f172a`,color:`#e2e8f0`,border:`none`},children:[(0,j.jsxs)(`div`,{style:{display:`flex`,justifyContent:`space-between`,alignItems:`center`,marginBottom:8},children:[(0,j.jsx)(`h3`,{style:{margin:0,color:`#5eead4`},children:`🎬 短视频`}),(0,j.jsx)(`span`,{style:{fontSize:11,color:`#94a3b8`},children:`Demo clip`})]}),te?(0,j.jsxs)(`div`,{className:`video-frame`,children:[(0,j.jsx)(`video`,{controls:!0,playsInline:!0,muted:!0,autoPlay:!0,loop:!0,preload:`auto`,className:`video-player`,src:te,children:`你的浏览器暂时播唔到呢条短视频。`},te),(0,j.jsx)(`p`,{className:`video-hint`,children:`若未自动播放，请点一下 ▶ 播放（示范片 · 无声）`})]}):(0,j.jsx)(`div`,{style:{padding:24,textAlign:`center`,color:`#94a3b8`},children:`播放占位`})]}),(0,j.jsx)(`h1`,{children:t.title}),(0,j.jsxs)(`p`,{style:{margin:`0 0 12px`,fontSize:12,color:`var(--muted)`},children:[`风格：`,vi[t.style],t.mediaType===`video`?` · 含短视频`:``]}),(0,j.jsx)(`div`,{className:`detail-body`,children:t.body}),t.disclaimer&&(0,j.jsxs)(`div`,{className:`disclaimer`,children:[`⚠️ `,t.disclaimer]}),(0,j.jsx)(`div`,{className:`tags`,children:t.tags.map(e=>(0,j.jsxs)(`span`,{className:`tag`,children:[`#`,e]},e))}),(0,j.jsxs)(`div`,{className:`post-stats`,style:{marginTop:16},children:[(0,j.jsxs)(`button`,{type:`button`,className:`like-btn${i?` on`:``}`,onClick:re,children:[i?`♥`:`♡`,` `,t.likes+o||`赞`]}),(0,j.jsxs)(`span`,{children:[`💬 `,Math.max(t.commentsCount,y.length)+m.length]})]}),ee&&(0,j.jsxs)(`section`,{className:`vote-panel`,"aria-label":`本机投票`,children:[(0,j.jsx)(`h3`,{className:`comments-title`,children:`投票（本机）`}),(0,j.jsx)(`p`,{className:`comments-hint`,children:`选 A / B / C · 存 localStorage · 登录后可同步（即将）`}),(0,j.jsx)(`div`,{className:`vote-options`,children:b.map(e=>(0,j.jsxs)(`button`,{type:`button`,className:`vote-btn${u===e.key?` on`:``}`,onClick:()=>x(e.key),children:[(0,j.jsx)(`strong`,{children:e.key}),(0,j.jsx)(`span`,{children:e.label}),u&&(0,j.jsx)(`em`,{children:f[e.key]})]},e.key))})]}),(0,j.jsxs)(`div`,{className:`share-row`,children:[(0,j.jsx)(`button`,{type:`button`,className:`btn ghost cta-btn`,onClick:ne,children:n?`已复制链接 ✓`:`🔗 复制链接`}),(0,j.jsx)(`p`,{className:`share-hint`,children:`公开链接可转发出群 · 唔似封闭群难分享`})]}),(0,j.jsxs)(`section`,{className:`comments-section`,children:[(0,j.jsx)(`h3`,{className:`comments-title`,children:`回复`}),(0,j.jsx)(`p`,{className:`comments-hint`,children:`本机回复可先写 · 登录后可同步（即将）`}),(0,j.jsxs)(`div`,{className:`reply-box`,children:[(0,j.jsx)(`textarea`,{value:g,onChange:e=>v(e.target.value),placeholder:`写一句邻居会讲嘅话…`,rows:3}),(0,j.jsx)(`button`,{type:`button`,className:`btn primary`,onClick:ie,children:`发送（本机）`})]}),(0,j.jsxs)(`ul`,{className:`comments-list`,style:{marginTop:14},children:[m.map(e=>(0,j.jsxs)(`li`,{className:`comment-item`,children:[(0,j.jsx)(`div`,{className:`avatar`,children:`✍️`}),(0,j.jsxs)(`div`,{className:`comment-body`,children:[(0,j.jsxs)(`div`,{className:`comment-meta`,children:[(0,j.jsx)(`strong`,{children:`我（本机）`}),(0,j.jsx)(`span`,{children:new Date(e.createdAt).toLocaleString(`zh-HK`,{month:`numeric`,day:`numeric`,hour:`2-digit`,minute:`2-digit`,timeZone:`Asia/Shanghai`})})]}),(0,j.jsx)(`p`,{children:e.text})]})]},e.id)),y.map(e=>(0,j.jsxs)(`li`,{className:`comment-item`,children:[(0,j.jsx)(`div`,{className:`avatar`,children:e.avatar}),(0,j.jsxs)(`div`,{className:`comment-body`,children:[(0,j.jsxs)(`div`,{className:`comment-meta`,children:[(0,j.jsx)(`strong`,{children:e.author}),(0,j.jsx)(`span`,{children:new Date(e.createdAt).toLocaleString(`zh-HK`,{month:`numeric`,day:`numeric`,hour:`2-digit`,minute:`2-digit`,timeZone:`Asia/Shanghai`})})]}),(0,j.jsx)(`p`,{children:e.text}),(0,j.jsxs)(`span`,{className:`comment-likes`,children:[`♥ `,e.likes]})]})]},e.id))]})]})]}),c&&(0,j.jsx)(`div`,{className:`toast`,children:c})]})}var Ci={生活:`🏠`,医疗:`🩺`,饮食:`🍜`,休闲海旁:`🌊`};function wi(){let e=br(),t=xr(),n=vr.filter(e=>e.mediaType===`video`).length;return(0,j.jsxs)(`div`,{className:`page`,children:[(0,j.jsx)(`h2`,{className:`section-title`,children:`分类浏览`}),(0,j.jsx)(`p`,{style:{fontSize:12,color:`var(--muted)`,marginTop:-6,marginBottom:14},children:`点分类会回到动态并真正过滤帖流`}),_r.map(t=>(0,j.jsxs)(A,{to:`/?cat=${encodeURIComponent(t)}`,className:`merchant-card`,children:[(0,j.jsx)(`div`,{className:`emoji`,children:Ci[t]}),(0,j.jsxs)(`div`,{className:`info`,children:[(0,j.jsx)(`h3`,{children:t}),(0,j.jsxs)(`p`,{children:[e[t],` 篇示范帖 · 点入过滤`]})]})]},t)),(0,j.jsxs)(A,{to:`/?cat=%E7%9F%AD%E8%A7%86%E9%A2%91`,className:`merchant-card`,children:[(0,j.jsx)(`div`,{className:`emoji`,children:`🎬`}),(0,j.jsxs)(`div`,{className:`info`,children:[(0,j.jsx)(`h3`,{children:`短视频`}),(0,j.jsxs)(`p`,{children:[n,` 篇 · 点入过滤`]})]})]}),(0,j.jsxs)(`div`,{className:`mono-box`,style:{marginTop:16},children:[(0,j.jsx)(`h3`,{children:`内容结构（示范数据）`}),(0,j.jsxs)(`ul`,{children:[(0,j.jsxs)(`li`,{children:[`小红书风：`,t.xiaohongshu]}),(0,j.jsxs)(`li`,{children:[`Instagram 风：`,t.instagram]}),(0,j.jsxs)(`li`,{children:[`Facebook 风：`,t.facebook]}),(0,j.jsxs)(`li`,{children:[`短视频帖：`,n]})]})]})]})}var Ti=[{id:`m1`,name:`海旁咖啡工作室`,category:`飲食 · Cafe`,blurb:`康城站步行 5 分鐘 · 示範商戶置頂`,emoji:`☕`,badge:`置頂推廣 · Demo`,cta:`WhatsApp 询价试投`},{id:`m2`,name:`LOHAS 家庭醫學診所`,category:`醫療 · 診所`,blurb:`預約資訊展示位 · 非醫療建議`,emoji:`🏥`,badge:`商戶月費 · Demo`,cta:`WhatsApp 询价试投`},{id:`m3`,name:`康城補習小班`,category:`教育 · 導師`,blurb:`本地導師曝光位（示範）`,emoji:`📚`,badge:`信息流合作 · Demo`,cta:`留下电话，我哋联络你`}];function Ei({compact:e,contextLabel:t}){let[n,r]=(0,_.useState)(!1),i=oi(t?{category:t}:void 0),a=si(i),o=!!ni.trim();async function s(){mr(`copy_inquiry`);try{await navigator.clipboard.writeText(i),r(!0),setTimeout(()=>r(!1),2e3)}catch{window.prompt(`請手動複製以下文案：`,i)}}return(0,j.jsxs)(`div`,{className:`cta-row${e?` compact`:``}`,children:[o&&a?(0,j.jsx)(`a`,{className:`btn primary cta-btn`,href:a,target:`_blank`,rel:`noopener noreferrer`,onClick:()=>mr(`wa_click`,t?`ctx`:`main`),children:`WhatsApp 询价试投`}):(0,j.jsx)(`button`,{type:`button`,className:`btn ghost cta-btn`,disabled:!0,title:`请先在 src/config/site.ts 设定 CONTACT_WHATSAPP`,children:`请先设定联络 WhatsApp`}),(0,j.jsx)(`button`,{type:`button`,className:`btn ghost cta-btn`,onClick:s,children:n?`已复制 ✓`:`复制询价文案`}),!o&&(0,j.jsxs)(`p`,{className:`cta-hint`,children:[`待填：喺 `,(0,j.jsx)(`code`,{children:`src/config/site.ts`}),` 填 `,(0,j.jsx)(`code`,{children:`CONTACT_WHATSAPP`}),`（例如 85291234567），或先撳「复制询价文案」贴去 WhatsApp。`]})]})}var Di=[`飲食 · Cafe`,`醫療 · 診所`,`教育 · 導師`,`零售 · 生活`,`美容 · 健康`,`活動 · 市集`,`其他`];function Oi({onToast:e}){let[t,n]=(0,_.useState)(``),[r,i]=(0,_.useState)(``),[a,o]=(0,_.useState)(``),[s,c]=(0,_.useState)(Di[0]),[l,u]=(0,_.useState)(ai[0].label),[d,f]=(0,_.useState)(``),[p,m]=(0,_.useState)(!1);function h(n){if(n.preventDefault(),!r.trim()||!a.trim()){e?.(`请填写店名同 WhatsApp／电话`);return}let i={id:`lead-${Date.now()}`,name:t.trim()||`（未填）`,shopName:r.trim(),phone:a.trim(),category:s,trial:l,notes:d.trim(),createdAt:new Date().toISOString()};di(i),mr(`lead_submit`,s);let o=oi({name:t.trim()||void 0,shopName:i.shopName,phone:i.phone,category:s,trial:l,notes:i.notes||void 0}),c=si(o);if(c)window.open(c,`_blank`,`noopener,noreferrer`);else{let e=ci(`【${i.shopName}】商户试投询价`,o);e&&(window.location.href=e)}m(!0),e?.(c?`已存本机 · 正打开 WhatsApp 联络站长`:`已存本机 · 请复制文案贴去 WhatsApp`)}let g=oi({name:t.trim()||void 0,shopName:r,phone:a,category:s,trial:l,notes:d.trim()||void 0});return(0,j.jsxs)(`div`,{className:`lead-panel`,id:`lead`,children:[(0,j.jsx)(`h3`,{children:`商户试投留资`}),(0,j.jsx)(`p`,{className:`lead-sub`,children:`诚实讲：累计访客大约九十（站内统计）。首周试用可议／可 5 折，不满意可停。提交后会打开 WhatsApp（852 4436 1681）预填询价文案，直接打到站长；同时本机也会存一份方便你自己对照。`}),(0,j.jsxs)(`form`,{onSubmit:h,className:`lead-form`,children:[(0,j.jsxs)(`div`,{className:`field`,children:[(0,j.jsxs)(`label`,{htmlFor:`lead-shop`,children:[`店名／品牌 `,(0,j.jsx)(`span`,{className:`req`,children:`必填`})]}),(0,j.jsx)(`input`,{id:`lead-shop`,value:r,onChange:e=>i(e.target.value),placeholder:`例如：海旁咖啡工作室`,required:!0,autoComplete:`organization`})]}),(0,j.jsxs)(`div`,{className:`field`,children:[(0,j.jsxs)(`label`,{htmlFor:`lead-phone`,children:[`WhatsApp／电话 `,(0,j.jsx)(`span`,{className:`req`,children:`必填`})]}),(0,j.jsx)(`input`,{id:`lead-phone`,type:`tel`,value:a,onChange:e=>o(e.target.value),placeholder:`例如：9123 4567`,required:!0,autoComplete:`tel`})]}),(0,j.jsxs)(`div`,{className:`field`,children:[(0,j.jsx)(`label`,{htmlFor:`lead-name`,children:`联络人姓名（可选）`}),(0,j.jsx)(`input`,{id:`lead-name`,value:t,onChange:e=>n(e.target.value),placeholder:`例如：阿明`,autoComplete:`name`})]}),(0,j.jsxs)(`div`,{className:`field`,children:[(0,j.jsx)(`label`,{htmlFor:`lead-cat`,children:`类别`}),(0,j.jsx)(`select`,{id:`lead-cat`,value:s,onChange:e=>c(e.target.value),children:Di.map(e=>(0,j.jsx)(`option`,{value:e,children:e},e))})]}),(0,j.jsxs)(`div`,{className:`field`,children:[(0,j.jsx)(`label`,{htmlFor:`lead-trial`,children:`想试投`}),(0,j.jsx)(`select`,{id:`lead-trial`,value:l,onChange:e=>u(e.target.value),children:ai.map(e=>(0,j.jsx)(`option`,{value:e.label,children:e.label},e.id))})]}),(0,j.jsxs)(`div`,{className:`field`,children:[(0,j.jsx)(`label`,{htmlFor:`lead-notes`,children:`备注（可选）`}),(0,j.jsx)(`textarea`,{id:`lead-notes`,value:d,onChange:e=>f(e.target.value),placeholder:`档期、预算、想露出位置……`,rows:2})]}),(0,j.jsx)(`button`,{type:`submit`,className:`btn primary`,style:{width:`100%`},children:`提交并打开 WhatsApp`})]}),p&&(0,j.jsxs)(`div`,{className:`lead-success`,children:[`✓ 已存本机。若 WhatsApp 未自动打开，可撳下面「WhatsApp 询价试投」或复制文案手动贴去。`,(0,j.jsx)(`pre`,{className:`inquiry-preview`,children:g})]}),(0,j.jsx)(`div`,{style:{marginTop:14},children:(0,j.jsx)(Ei,{contextLabel:s})})]})}function ki(){let[e,t]=(0,_.useState)(null),n=bt();function r(e){t(e),setTimeout(()=>t(null),2400)}return(0,_.useEffect)(()=>{if(n.hash!==`#lead`&&new URLSearchParams(n.search).get(`focus`)!==`lead`)return;let e=window.setTimeout(()=>{document.getElementById(`lead`)?.scrollIntoView({behavior:`smooth`,block:`start`})},80);return()=>window.clearTimeout(e)},[n.hash,n.search]),(0,j.jsxs)(`div`,{className:`page`,children:[(0,j.jsx)(`h2`,{className:`section-title`,children:`商户合作`}),(0,j.jsx)(`div`,{className:`banner-demo`,style:{margin:`0 0 12px`},children:`置顶推广 · 商户合作位 · 想试投一周？撳下面留资`}),(0,j.jsxs)(`div`,{className:`hero-cta mono-box`,children:[(0,j.jsx)(`h3`,{children:`商户试投一周`}),(0,j.jsx)(`p`,{style:{margin:`0 0 12px`,fontSize:13,color:`#64748b`},children:`本地 Cafe、诊所、补习、市集主办——喺康城住户信息流露出。示范价 · 可议。 累计访客大约九十；首周可议／可 5 折。`}),(0,j.jsx)(Ei,{}),(0,j.jsx)(`a`,{href:`#lead`,className:`rates-link`,onClick:e=>{e.preventDefault(),document.getElementById(`lead`)?.scrollIntoView({behavior:`smooth`,block:`start`})},children:`直接留资（店名＋WhatsApp）→`}),(0,j.jsx)(A,{to:`/rates`,className:`rates-link`,children:`查看完整价目表 →`}),(0,j.jsx)(A,{to:`/why-us`,className:`rates-link`,children:`点解选我们而唔系 FB／TG 群 →`})]}),(0,j.jsx)(Oi,{onToast:r}),Ti.map(e=>(0,j.jsxs)(`div`,{className:`merchant-card merchant-card-boost`,children:[(0,j.jsx)(`div`,{className:`emoji`,children:e.emoji}),(0,j.jsxs)(`div`,{className:`info`,children:[(0,j.jsxs)(`span`,{className:`badge badge-coop`,children:[`合作 · `,e.badge]}),(0,j.jsx)(`h3`,{children:e.name}),(0,j.jsxs)(`p`,{children:[e.category,` · `,e.blurb]}),(0,j.jsx)(`div`,{className:`merchant-card-actions`,children:(0,j.jsx)(Ei,{compact:!0,contextLabel:e.category})})]})]},e.id)),(0,j.jsxs)(`div`,{className:`mono-box`,children:[(0,j.jsxs)(`div`,{className:`rate-heading-row`,children:[(0,j.jsx)(`h3`,{children:`示范价目（HKD）`}),(0,j.jsx)(A,{to:`/rates`,className:`rates-link-inline`,children:`完整版`})]}),(0,j.jsx)(`p`,{className:`demo-price-tag`,children:`示范价 · 可议`}),fi.map(e=>(0,j.jsxs)(`div`,{className:`pricing-row`,children:[(0,j.jsxs)(`span`,{children:[e.name,(0,j.jsxs)(`small`,{className:`price-period`,children:[` · `,e.period]})]}),(0,j.jsx)(`strong`,{children:e.price})]},e.id))]}),(0,j.jsxs)(`div`,{className:`mono-box`,children:[(0,j.jsx)(`h3`,{children:`路线图（未上线）`}),(0,j.jsxs)(`ul`,{children:[(0,j.jsx)(`li`,{children:`活动票务／团购分销`}),(0,j.jsx)(`li`,{children:`短视频商户口播套餐（价目已列，制作见 VIDEO_PLAYBOOK）`})]})]}),e&&(0,j.jsx)(`div`,{className:`toast`,children:e})]})}var Ai=`https://hujhkukkyjkuy.github.io/lohas-life-forum/?notrack=1#/coop`;function ji(){let[e,t]=(0,_.useState)(null);function n(){t(`登录后可发帖同步／收藏（即将开放）`),setTimeout(()=>t(null),2400)}return(0,j.jsxs)(`div`,{className:`page`,children:[(0,j.jsx)(`h2`,{className:`section-title`,children:`我的`}),(0,j.jsxs)(A,{to:`/coop`,className:`coop-lead-card`,children:[(0,j.jsx)(`div`,{className:`coop-lead-icon`,children:`🏪`}),(0,j.jsxs)(`div`,{className:`coop-lead-body`,children:[(0,j.jsx)(`strong`,{children:`商户合作／试投留资`}),(0,j.jsx)(`p`,{children:`累计访客约九十 · 首周可议／可 5 折 · 提交即 WhatsApp 站长`}),(0,j.jsx)(`span`,{className:`coop-lead-cta`,children:`去留资 →`})]})]}),(0,j.jsxs)(`div`,{className:`me-hero`,children:[(0,j.jsx)(`div`,{className:`emoji`,children:`👤`}),(0,j.jsxs)(`div`,{children:[(0,j.jsx)(`h3`,{children:`康城访客（示范）`}),(0,j.jsx)(`p`,{children:`未接登录 · MVP 本地预览`})]})]}),(0,j.jsxs)(`div`,{className:`login-cta-card`,children:[(0,j.jsxs)(`div`,{children:[(0,j.jsx)(`strong`,{children:`想玩更多？`}),(0,j.jsx)(`p`,{children:`登录后可发帖同步／收藏同参与投票（即将开放）`})]}),(0,j.jsxs)(`div`,{className:`login-cta-actions`,children:[(0,j.jsx)(`button`,{type:`button`,className:`btn primary`,onClick:n,children:`登录（即将）`}),(0,j.jsx)(A,{to:`/`,className:`btn ghost`,children:`去动态逛逛`})]})]}),(0,j.jsxs)(`div`,{className:`mono-box`,children:[(0,j.jsx)(`h3`,{children:`关于康城生活圈`}),(0,j.jsxs)(`ul`,{children:[(0,j.jsx)(`li`,{children:`定位：日出康城生活社区 · 非官方`}),(0,j.jsx)(`li`,{children:`内容：生活 · 医疗资讯 · 饮食 · 休闲海旁 · 短视频`}),(0,j.jsx)(`li`,{children:`示范社区 · 内容示意 · 非官方屋苑频道`})]})]}),(0,j.jsxs)(`div`,{className:`mono-box ops-entry`,children:[(0,j.jsx)(`h3`,{children:`商户试投（可选）`}),(0,j.jsx)(`p`,{className:`ops-lead`,children:`公开信息流试投 · 唔似 FB 群禁广告`}),(0,j.jsxs)(A,{to:`/coop`,className:`ops-link-card`,children:[(0,j.jsx)(`span`,{className:`ops-icon`,children:`✍️`}),(0,j.jsxs)(`span`,{children:[(0,j.jsx)(`strong`,{children:`试投留资 /coop`}),(0,j.jsx)(`small`,{children:`提交 → WhatsApp 站长 · 分享用 ?notrack=1#/coop`})]})]}),(0,j.jsxs)(A,{to:`/rates`,className:`ops-link-card`,children:[(0,j.jsx)(`span`,{className:`ops-icon`,children:`💰`}),(0,j.jsxs)(`span`,{children:[(0,j.jsx)(`strong`,{children:`合作价目 /rates`}),(0,j.jsx)(`small`,{children:`示范价 · 可议 · 含询价 CTA`})]})]}),(0,j.jsxs)(A,{to:`/merchants`,className:`ops-link-card`,children:[(0,j.jsx)(`span`,{className:`ops-icon`,children:`🏪`}),(0,j.jsxs)(`span`,{children:[(0,j.jsx)(`strong`,{children:`商户页 · 留下电话`}),(0,j.jsx)(`small`,{children:`示范位 + Lead form`})]})]}),(0,j.jsxs)(A,{to:`/why-us`,className:`ops-link-card`,children:[(0,j.jsx)(`span`,{className:`ops-icon`,children:`⚔️`}),(0,j.jsxs)(`span`,{children:[(0,j.jsx)(`strong`,{children:`点解选我们 /why-us`}),(0,j.jsx)(`small`,{children:`对标 FB／TG 群`})]})]}),(0,j.jsxs)(A,{to:`/categories`,className:`ops-link-card`,children:[(0,j.jsx)(`span`,{className:`ops-icon`,children:`🗂️`}),(0,j.jsxs)(`span`,{children:[(0,j.jsx)(`strong`,{children:`分类浏览`}),(0,j.jsx)(`small`,{children:`点分类会过滤动态帖流`})]})]}),(0,j.jsxs)(A,{to:`/stats`,className:`ops-link-card`,children:[(0,j.jsx)(`span`,{className:`ops-icon`,children:`📊`}),(0,j.jsxs)(`span`,{children:[(0,j.jsx)(`strong`,{children:`访客统计 /stats`}),(0,j.jsx)(`small`,{children:`来源 fb／tg／xhs、每帖浏览`})]})]}),(0,j.jsxs)(`p`,{className:`ops-share-hint`,children:[`分享链接：`,Ai]})]}),e&&(0,j.jsx)(`div`,{className:`toast`,children:e})]})}function Mi(){let[e,t]=(0,_.useState)(null);function n(e){t(e),setTimeout(()=>t(null),2400)}return(0,j.jsxs)(`div`,{className:`page`,children:[(0,j.jsxs)(`div`,{className:`detail-header`,style:{margin:`0 -16px 8px`,position:`static`},children:[(0,j.jsx)(A,{to:`/merchants`,className:`back-btn`,"aria-label":`返回商户`,children:`←`}),(0,j.jsxs)(`div`,{children:[(0,j.jsx)(`strong`,{children:`合作价目`}),(0,j.jsx)(`div`,{style:{fontSize:11,color:`#64748b`},children:`示范价 · 可议`})]})]}),(0,j.jsx)(`div`,{className:`banner-demo`,style:{margin:`0 0 12px`},children:`示范价 · 可议 · 非正式报价 · 按曝光与档期调整`}),(0,j.jsxs)(`div`,{className:`mono-box vs-groups`,children:[(0,j.jsx)(`h3`,{children:`对标群组`}),(0,j.jsxs)(`p`,{children:[`Facebook／Telegram 封闭群好多时`,(0,j.jsx)(`strong`,{children:`禁广告`}),`、要审批、难搜。我哋系公开生活圈，有费率页、欢迎商户试投——链接可以转发出圈。`]}),(0,j.jsx)(A,{to:`/why-us`,className:`rates-link`,children:`点解选我们而唔系 FB／TG 群 →`})]}),(0,j.jsx)(`div`,{className:`rate-grid`,children:fi.map(e=>(0,j.jsxs)(`div`,{className:`rate-card`,children:[(0,j.jsxs)(`div`,{className:`rate-card-top`,children:[(0,j.jsx)(`span`,{className:`rate-badge`,children:`合作`}),(0,j.jsx)(`span`,{className:`rate-period`,children:e.period})]}),(0,j.jsx)(`h3`,{children:e.name}),(0,j.jsx)(`p`,{className:`rate-price`,children:e.price}),(0,j.jsx)(`p`,{className:`rate-note`,children:e.note})]},e.id))}),(0,j.jsxs)(`div`,{className:`mono-box`,children:[(0,j.jsx)(`h3`,{children:`点样开始试投？`}),(0,j.jsxs)(`ul`,{children:[(0,j.jsx)(`li`,{children:`冷启动建议：先试「置顶 7 日」或「信息流合作卡」`}),(0,j.jsx)(`li`,{children:`价可偏低换案例同截图证言`}),(0,j.jsx)(`li`,{children:`详价见仓内 MONETIZATION.md · 作战计划见 docs/MONEY_BATTLE_PLAN.md`})]}),(0,j.jsx)(`div`,{style:{marginTop:12},children:(0,j.jsx)(Ei,{})})]}),(0,j.jsx)(Oi,{onToast:n}),e&&(0,j.jsx)(`div`,{className:`toast`,children:e})]})}var Ni=[{feature:`公开可搜`,us:`✓ 公开网页 URL`,groups:`✗ 封闭／难搜`},{feature:`欢迎广告`,us:`✓ 商户优先费率`,groups:`✗ 群组常禁广告`},{feature:`有费率页`,us:`✓ #/rates 一目了然`,groups:`✗ 要私聊问价`},{feature:`可留资`,us:`✓ 表单／WhatsApp`,groups:`✗ 审批／admin 把关`},{feature:`链接可转发`,us:`✓ 帖子复制链接`,groups:`✗ 出唔到群难分享`},{feature:`SEO／发现`,us:`✓ 可被搜寻引擎索引`,groups:`✗ 要入会先睇到`}];function Pi(){let[e,t]=(0,_.useState)(null);function n(e){t(e),setTimeout(()=>t(null),2400)}return(0,j.jsxs)(`div`,{className:`page`,children:[(0,j.jsxs)(`div`,{className:`detail-header`,style:{margin:`0 -16px 8px`,position:`static`},children:[(0,j.jsx)(A,{to:`/merchants`,className:`back-btn`,"aria-label":`返回商户`,children:`←`}),(0,j.jsxs)(`div`,{children:[(0,j.jsx)(`strong`,{children:`点解选我们`}),(0,j.jsx)(`div`,{style:{fontSize:11,color:`#64748b`},children:`对标 FB／TG 群`})]})]}),(0,j.jsx)(`h2`,{className:`why-title`,children:`点解商户选我们而唔系 Facebook／Telegram 群`}),(0,j.jsxs)(`p`,{className:`why-lead`,children:[`封闭群难发现、要审批，仲经常`,(0,j.jsx)(`strong`,{children:`禁广告`}),`。康城生活圈系公开网页：有费率、可留资、链接可转发——欢迎商户试投一周。`]}),(0,j.jsx)(`div`,{className:`compare-wrap`,children:(0,j.jsxs)(`table`,{className:`compare-table`,children:[(0,j.jsx)(`thead`,{children:(0,j.jsxs)(`tr`,{children:[(0,j.jsx)(`th`,{children:`能力`}),(0,j.jsx)(`th`,{children:`康城生活圈`}),(0,j.jsx)(`th`,{children:`FB／TG 群`})]})}),(0,j.jsx)(`tbody`,{children:Ni.map(e=>(0,j.jsxs)(`tr`,{children:[(0,j.jsx)(`td`,{children:e.feature}),(0,j.jsx)(`td`,{className:`cell-us`,children:e.us}),(0,j.jsx)(`td`,{className:`cell-them`,children:e.groups})]},e.feature))})]})}),(0,j.jsxs)(`div`,{className:`mono-box`,children:[(0,j.jsx)(`h3`,{children:`同其他渠道点分`}),(0,j.jsxs)(`ul`,{children:[(0,j.jsxs)(`li`,{children:[(0,j.jsx)(`strong`,{children:`vs 已停运独立论坛`}),`：我哋做开放网页主场，唔靠入会先睇到。`]}),(0,j.jsxs)(`li`,{children:[(0,j.jsx)(`strong`,{children:`vs LIHKG`}),`：我哋做生活／饮食／医疗资讯／海旁，唔做物业八卦板。`]})]})]}),(0,j.jsxs)(`div`,{className:`hero-cta mono-box`,children:[(0,j.jsx)(`h3`,{children:`想试投？即刻联络`}),(0,j.jsx)(`p`,{style:{margin:`0 0 12px`,fontSize:13,color:`#64748b`},children:`WhatsApp 询价 · 或睇完整示范价 · 商户页留电话`}),(0,j.jsx)(Ei,{}),(0,j.jsxs)(`div`,{className:`why-links`,children:[(0,j.jsx)(A,{to:`/rates`,className:`rates-link`,children:`查看合作价目 →`}),(0,j.jsx)(A,{to:`/merchants`,className:`rates-link`,children:`去商户合作页 →`})]})]}),(0,j.jsx)(Oi,{onToast:n}),e&&(0,j.jsx)(`div`,{className:`toast`,children:e})]})}var Fi=`https://hujhkukkyjkuy.github.io/lohas-life-forum/?notrack=1#/coop`;function Ii(){let[e,t]=(0,_.useState)(null),[n,r]=(0,_.useState)(!1);function i(e){t(e),setTimeout(()=>t(null),2400)}async function a(){try{await navigator.clipboard.writeText(Fi),r(!0),i(`分享链接已复制`),setTimeout(()=>r(!1),2e3)}catch{window.prompt(`请手动复制分享链接：`,Fi)}}return(0,j.jsxs)(`div`,{className:`page`,children:[(0,j.jsxs)(`div`,{className:`detail-header`,style:{margin:`0 -16px 8px`,position:`static`},children:[(0,j.jsx)(A,{to:`/me`,className:`back-btn`,"aria-label":`返回我的`,children:`←`}),(0,j.jsxs)(`div`,{children:[(0,j.jsx)(`strong`,{children:`商户合作／试投留资`}),(0,j.jsx)(`div`,{style:{fontSize:11,color:`#64748b`},children:`直接 WhatsApp 站长`})]})]}),(0,j.jsx)(`div`,{className:`banner-demo`,style:{margin:`0 0 12px`},children:`累计访客约九十 · 首周可议／可 5 折 · 不满意可停`}),(0,j.jsx)(Oi,{onToast:i}),(0,j.jsxs)(`div`,{className:`mono-box`,children:[(0,j.jsx)(`h3`,{children:`分享给商户朋友`}),(0,j.jsx)(`p`,{style:{margin:`0 0 10px`,fontSize:12,color:`#64748b`,wordBreak:`break-all`},children:Fi}),(0,j.jsx)(`button`,{type:`button`,className:`btn ghost`,onClick:a,style:{width:`100%`},children:n?`已复制 ✓`:`复制分享链接`}),(0,j.jsx)(A,{to:`/rates`,className:`rates-link`,style:{display:`block`,marginTop:12},children:`查看完整价目表 →`}),(0,j.jsx)(A,{to:`/merchants`,className:`rates-link`,style:{display:`block`},children:`商户合作页（含示范位） →`})]}),e&&(0,j.jsx)(`div`,{className:`toast`,children:e})]})}function Li(){let{pathname:e}=bt();return(0,_.useEffect)(()=>{pr(e)},[e]),null}function Ri(){let[e,t]=(0,_.useState)(!1),[n,r]=(0,_.useState)(null),i=Ct();function a(e){r(e),setTimeout(()=>r(null),2400)}return(0,j.jsxs)(`div`,{className:`app-shell`,children:[(0,j.jsxs)(Xt,{children:[(0,j.jsx)(Jt,{path:`/`,element:(0,j.jsx)(hi,{})}),(0,j.jsx)(Jt,{path:`/post/:id`,element:(0,j.jsx)(Si,{})}),(0,j.jsx)(Jt,{path:`/categories`,element:(0,j.jsx)(wi,{})}),(0,j.jsx)(Jt,{path:`/merchants`,element:(0,j.jsx)(ki,{})}),(0,j.jsx)(Jt,{path:`/coop`,element:(0,j.jsx)(Ii,{})}),(0,j.jsx)(Jt,{path:`/rates`,element:(0,j.jsx)(Mi,{})}),(0,j.jsx)(Jt,{path:`/why-us`,element:(0,j.jsx)(Pi,{})}),(0,j.jsx)(Jt,{path:`/me`,element:(0,j.jsx)(ji,{})}),(0,j.jsx)(Jt,{path:`/stats`,element:(0,j.jsx)(Or,{})}),(0,j.jsx)(Jt,{path:`*`,element:(0,j.jsx)(qt,{to:`/`,replace:!0})})]}),(0,j.jsx)(kr,{onCompose:()=>t(!0)}),(0,j.jsx)(`div`,{className:`forum-compose`,children:(0,j.jsx)(Ar,{open:e,onClose:()=>t(!1),onSubmit:({title:e,body:n,category:r})=>{let o=new Date,s={id:`local-${o.getTime()}`,title:e,body:n,category:r,style:`facebook`,author:`我（本地示范）`,authorAvatar:`✍️`,likes:0,commentsCount:0,createdAt:o.toISOString(),tags:[`本地发帖`],coverEmoji:`📝`,gradient:`linear-gradient(135deg, #0D9F6E, #00C2A8)`,mediaType:`text`};Pr(s),window.dispatchEvent(new Event(`lohas-local-posts`)),t(!1),a(`已发布到本机 · 登录后可同步（即将）`),i(`/post/${s.id}`)}})}),n&&(0,j.jsx)(`div`,{className:`toast`,children:n})]})}function zi(){return(0,j.jsxs)(In,{children:[(0,j.jsx)(Li,{}),(0,j.jsx)(Ri,{})]})}dr(),(0,v.createRoot)(document.getElementById(`root`)).render((0,j.jsx)(_.StrictMode,{children:(0,j.jsx)(zi,{})}));