$(function () {
  const logo1 = document.querySelector(".hero__layer-logo1");
  const logo2 = document.querySelector(".hero__layer-logo2");

  let virtualScroll = 0;

  window.addEventListener("wheel", (e) => {
    virtualScroll += e.deltaY;

    virtualScroll = Math.max(0, Math.min(virtualScroll, 400));

    const progress = virtualScroll / 400;
    const opacity = 1 - progress;
    const blur = progress * 20;

    logo1.style.opacity = opacity;
    logo2.style.opacity = opacity;

    logo1.style.filter = `blur(${blur}px)`;
    logo2.style.filter = `blur(${blur}px)`;
  });
});
