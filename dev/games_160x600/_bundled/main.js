(function e(t,n,r){function s(o,u){if(!n[o]){if(!t[o]){var a=typeof require=="function"&&require;if(!u&&a)return a(o,!0);if(i)return i(o,!0);var f=new Error("Cannot find module '"+o+"'");throw f.code="MODULE_NOT_FOUND",f}var l=n[o]={exports:{}};t[o][0].call(l.exports,function(e){var n=t[o][1][e];return s(n?n:e)},l,l.exports,e,t,n,r)}return n[o].exports}var i=typeof require=="function"&&require;for(var o=0;o<r.length;o++)s(r[o]);return s})({1:[function(require,module,exports){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
function commonInit() {
  var tl = new TimelineMax({
    onComplete: function onComplete() {
      if (document.getElementById("legalBtn")) {
        TweenLite.to(".f4_legal", { opacity: 1 });
        TweenLite.set("#legalBtn", { display: "block" });
      }
    }
  });
  tl.set(".f4_legal", { opacity: 0 });
  tl.set(".frame1", { opacity: 1 });
  tl.from(".f1_txt", { duration: 0.4, opacity: 0, y: "-=100", stagger: 0.2 });

  return tl;
  //gar
}

exports.commonInit = commonInit;

},{}],2:[function(require,module,exports){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
CustomEase.create("custom", "M0,0 C0.14,0 0.234,0.438 0.264,0.561 0.305,0.728 0.4,1.172 0.55,1.172 0.652,1.172 0.722,1.102 0.77,1.024 0.834,0.93 0.89,0.946 0.916,0.946 0.952,0.946 1,1 1,1 ");

function olg() {
  TweenLite.set("#olg", { opacity: 1 });

  var tl = new TimelineMax({
    onStart: function onStart() {
      if (document.querySelector(".olg-static")) {
        TweenLite.set(".olg-static", { opacity: 0 });
      }
    }
  });

  tl.to("#bluewedge1", { duration: 0.5, ease: "power1.inOut", scaleY: 1, scale: 1, x: 0, y: 0 }, 0);
  tl.to("#redwedge1", { duration: 0.8, ease: "power1.inOut", scaleY: 1, scale: 1, x: 0, y: 0 }, 0).from("#group-o", { duration: 1, y: 200, ease: "custom" }, 0).from("#group-l", { duration: 1, y: 200, ease: "custom" }, 0.1).from("#group-g", { duration: 1, y: 200, ease: "custom" }, 0.2).from("#group-o", { duration: 0.8, scale: 0.4, ease: "power1.out" }, 0.3).from("#group-l", { duration: 0.8, scale: 0.4, ease: "power1.out" }, 0.4).from("#group-g", { duration: 0.8, scale: 0.4, ease: "power1.out" }, 0.5).from("#letter-o", { duration: 0.25, scale: 0, ease: "back.out(2)", svgOrigin: "28pt 75pt" }, 0.9).from("#letter-l", { duration: 0.25, scale: 0, ease: "back.out(2)", svgOrigin: "55pt 75pt" }, 1).from("#letter-g", { duration: 0.25, scale: 0, ease: "back.out(2)", svgOrigin: "80pt 75pt" }, 1.1);

  // tl.timeScale(2)

  return tl;
}

exports.olg = olg;

},{}],3:[function(require,module,exports){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
var games = {
  t1: 1.8,
  t2: 2.2
};

var theme1 = {
  t1: 1.8,
  t2: 2
};

var arcade = {
  t1: 2,
  t2: 2.5
};

var theme2 = {
  t1: 0.5,
  t2: 1.5
};

var progressive = {
  t1: 2,
  t2: 1.5
};

var safety = {
  t1: 2.2,
  t2: 1.8
};

exports.games = games;
exports.theme1 = theme1;
exports.arcade = arcade;
exports.theme2 = theme2;
exports.progressive = progressive;
exports.safety = safety;

},{}],4:[function(require,module,exports){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});

var _proline = require("./proline");

var _reads = require("./reads");

var _common = require("./common");

var time = {
  t1: 1.8,
  t2: 3
};

function init() {
  var tl = (0, _common.commonInit)();

  tl.add("f2", "+=.5");
  var ok = ["300x250", "160x600", "300x600"];
  // if (ok.includes(universalBanner.size)) {
  //   tl.from([".f2_hero", ".f2_txt_1", ".f2_txt_2", ".f2_txt_3"], { duration: 0.1, opacity: 0 }, "f2");
  // }

  // tl.from(".f2_device", { duration: 0.3, opacity: 0 }, "f2+=.2");

  tl.from(".f2_txt", { duration: 0.3, opacity: 0 }, "f2+=.1");

  tl.add("f3", "+=" + time.t1);
  tl.to(".f2_txt", { duration: 0.3, opacity: 0 }, "f3");
  tl.from(".f3_txt", { duration: 0.3, opacity: 0 });

  tl.add("f4", "+=" + time.t2);
  tl.to(".f1_txt", { duration: 0.3, opacity: 0 }, "f4");
  tl.to(".f2_device", { duration: 0.3, opacity: 0 }, "f4");
  tl.to(".f3_txt", { duration: 0.3, opacity: 0 }, "f4");
  tl.to(".f2_txt", { duration: 0.3, opacity: 0 }, "f4");

  tl.from(".f4_bg", { duration: 0.3, opacity: 0 }, "f4");

  tl.from(".f4_device", { duration: 0.3, opacity: 0 });
  tl.from(".f4_txt", { duration: 0.3, opacity: 0 });
  tl.from(".f4_cta", { duration: 0.3, opacity: 0 }, "+=.3");

  tl.add((0, _proline.olg)());

  return tl;
}

exports.init = init;

},{"./common":1,"./proline":2,"./reads":3}],5:[function(require,module,exports){
"use strict";

var _commonJsYpy_theme2Js = require("../../_common/js/ypy_theme2.js");

(0, _commonJsYpy_theme2Js.init)();

},{"../../_common/js/ypy_theme2.js":4}]},{},[5])


//# sourceMappingURL=main.js.map
