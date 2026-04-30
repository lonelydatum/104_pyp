import { commonInit } from "../../_common/js/common.js";
import { games } from "../../_common/js/reads.js";
import { olg } from "../../_common/js/proline.js";

function init() {
  const tl = new TimelineMax({
    onComplete: () => {
      if (document.getElementById("legalBtn")) {
        TweenLite.to(".f4_legal", { opacity: 1 });
        TweenLite.set("#legalBtn", { display: "block" });
      }
    },
  });
  tl.set(".f4_legal", { opacity: 0 });
  tl.set(".frame1", { opacity: 1 });

  tl.from(".f1_txt", { stagger: 0.2, duration: 0.3, opacity: 0, y: "-=50" });

  tl.add("f2", "+=.3");

  tl.to(".f1", { duration: 0.3, opacity: 0 }, "f2");

  tl.from(".f2_txt", { duration: 0.3, opacity: 0 }, "+=.3");

  tl.add("f3", `+=${games.t1}`);
  tl.to(".f2_txt", { duration: 0.2, opacity: 0 }, "f3");

  tl.from(".f3_txt", { duration: 0.3, opacity: 0 });

  tl.add("f4", `+=${games.t2}`);
  tl.to([".f3_txt", ".f1_txt_1", ".f1_txt_2", ".f1_txt_3"], { duration: 0.3, opacity: 0 }, "f4");
  tl.to(".f2_txt", { duration: 0.3, opacity: 0 }, "f4");
  tl.to(".f1_device", { duration: 0.3, x: "+=50" });

  tl.from(".f4_txt", { duration: 0.3, opacity: 0 });
  tl.from(".f4_cta", { duration: 0.3, opacity: 0 });

  tl.add(olg());

  return tl;
}

init();
