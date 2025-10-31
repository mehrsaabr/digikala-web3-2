const Hotsliderleft = async () => {
  let hotsliderleft = "";
  try {
    let data = await fetch("https://mehrsaabr.github.io/digikala-web3/db.json");
    let res = await data.json();
    hotsliderleft = res.Hotsliderleft.map((item) => {
      return ` <div class="swiper-slide desktop:w-[160px] h-[100%] mobile:w-[50px] ">
  <div class="desktop:w-[160px] h-[100%] bg-[#fff] mobile:w-[50px] ">
    <img
      src="${item.image1}"
      alt=""
      class="desktop:w-[132px] desktop:h-[132px] mx-auto mobile:w-[40px] mobile:h-[40px] desktop:pt-[8px] mobile:pt-[2px]"
    />
    <div class="w-[80%] desktop:h-[40px] mobile:h-[15px] mx-auto desktop:mt-[10px] mobile:mt-[5px]">
      <p class="line-clamp-2 font-Yekan desktop:text-[13px] desktop:pt-[5px] mobile:text-[4px] text-[#62666d] text-center">
        ${item.title}
      </p>
    </div>
    <div class="w-[85%] mx-auto desktop:h-[50px] mobile:h-[18px] desktop:mt-[10px] mobile:mt-[3px]">
      <div class="w-[100%] h-[60%] flex flex-row flex-wrap justify-between">
        <div class="desktop:w-[34px] desktop:h-[18px] mobile:w-[10px] mobile:h-[5px] mobile:rounded-[8px] bg-[#d32f2f] desktop:rounded-[20px] desktop:mt-[5px] mobile:mt-[3px]">
          <p class="font-Yekan font-bold text-white desktop:text-[12px] desktop:pr-[8px] mobile:pr-[1px] mobile:text-[4.2px] desktop:pt-[2px]">
            ${item.percent}
          </p>
        </div>
        <div class="desktop:w-[80px] h-[100%] mobile:w-[28px] mobile:text-[4.2px] flex flex-row flex-wrap">
          <p class="font-Yekan font-bold text-[#3f4064] desktop:text-[12px] mobile:text-[4px] desktop:pt-[5px] mobile:pt-[2px] mobile:mr-[2px]">
            ${item.realprice}
          </p>
          <img
            src="./src/images/hotslider/toman.svg"
            alt=""
            class="desktop:w-[13px] desktop:h-[13px] mobile:w-[4px] mobile:h-[4px] desktop:mt-[5px] mobile:mt-[3px]"
          />
        </div>
      </div>
      <div class="w-[100%] h-[40%]">
        <p class="text-[#c0c2c5] desktop:text-[12px] mobile:text-[4px] line-through desktop:mr-[62px] mobile:mr-[19px]">
          ${item.discountprice}
        </p>
      </div>
    </div>
  </div>
</div> `;
    });
    document.querySelector(".hotsliderleft-api").innerHTML =
      hotsliderleft.join(" ");
  } catch (error) {
    console.log(error.message);
  }
};
export default Hotsliderleft;
