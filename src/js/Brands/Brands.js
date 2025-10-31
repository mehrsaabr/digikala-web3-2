const Brands = async () => {
  let brands = "";
  try {
    let data = await fetch("https://mehrsaabr.github.io/digikala-web3/db.json");
    let res = await data.json();
    brands = res.Brands.map((item) => {
      return ` <div
                class="swiper-slide desktop:w-[145px] h-[100%] mobile:w-[80px] flex flex-row flex-wrap"
              >
                <img src="${item.image}" alt="" class="desktop:mt-[20px] mobile:mt-[8px]
                 desktop:w-[110px] desktop:h-[110px] mobile:w-[35px] mobile:h-[35px] mx-auto" />
              </div>`;
    });
    document.querySelector(".Brands_wrapper").innerHTML = brands.join(" ");
  } catch (error) {
    console.log(error.message);
  }
};
export default Brands;
