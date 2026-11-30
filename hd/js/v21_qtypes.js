// 高清版不再出「听音选义」(fmt:'listen') 和「例句填空」(fmt:'cloze')。
// 这两种题会打断闯关首领战、困难 / 修罗，以及陪练的困难 / 修罗，已从出题里拿掉。
// 普通单词选择题和题下例句（quiz.js 的 ex）、短语题的 fmt:'blank' 都不在这里改。
// 本文件仍由 hd/index.html 引入，但不再包一层 campNextQ / startMatch / drawPanel / input：
// 不把题改成这两种、不改写题面、不出声、不拦截 R 键或点击。
// 旧入口若被调用，原样交回题目或返回 null，造不出 listen / cloze。
(function () {
  const W = window.WF = window.WF || {};
  const G = W.Game && W.Game.prototype;
  if (!G) return;
  G.qSpecialOn = function () { return false; };
  G.makeListen = function () { return null; };
  G.makeCloze = function () { return null; };
  G.qSpecial = function (q) { return q; };
  G.qtSpeak = function () {};
})();
