function scrollanime() {
  const scroll = new LocomotiveScroll({
    el: document.querySelector("#main"),
    smooth: true,
  });
}

function loaderanimation() {
  var h5timer = document.querySelector(".number h5");
  var count = 0;
  setInterval(function () {
    if (count < 100) {
      h5timer.innerHTML = count++;
    } else {
      count = 100;
      h5timer.innerHTML = count;
    }
  }, 30);

  var timeline = gsap.timeline();
  gsap.from(".line h1", {
    y: 180,
    stagger: 0.5,
    duration: 0.6,
    delay: 0.3,
  });

  timeline.to("#loader", {
    opacity: 0,
    duration: 0.4,
    delay: 4,
    display: "none",
  });
  timeline.from("#page1", {
    y: 1200,
    opacity: 0,
  });

  timeline.from("nav", {
    opacity: 1,
  });
  timeline.from("#hero1 h1, #hero2 h1, #hero3 h2, #hero4 h1", {
    y: 100,
    stagger: 0.2,
    delay: 0,
    opacity: 0,
  });
  timeline.to("#hero1 h1, #hero2 h1, #hero3 h2, #hero4 h1", {
    y: 0,
    opacity: 1,
    delay: 0,
  });
}

scrollanime();
loaderanimation();
