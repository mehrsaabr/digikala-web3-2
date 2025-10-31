const Slider= async () => {
  let slider = "";
  try {
    let data = await fetch("https://mehrsaabr.github.io/digikala-web3/db.json");
    let res = await data.json();
    slider = res.Slider.map((item) => {
      return `<div class="swiper-slide"><img src="${item.image}" alt="${item.alt}"></div> `;
    });
    document.querySelector(".slider_wrapper").innerHTML = slider.join(" ");
  } catch (error) {
    console.log(error.message);
  }
};
export default Slider;
