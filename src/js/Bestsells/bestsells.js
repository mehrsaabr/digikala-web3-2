const Bestsells = async () => {
  let bestsells = "";
  try {
    let data = await fetch("https://mehrsaabr.github.io/digikala-web3/db.json");
    let res = await data.json();
    bestsells = res.Bestsells.map((item) => {
      return `<div class="swiper-slide">
                <div
                  class="desktop:w-[321px] mobile:w-[83px] h-[100%] "
                >
                  <div
                    class="w-[100%] desktop:h-[86px] mobile:h-[30px]  flex flex-row flex-wrap"
                  >
                    <img
                      src="${item.image1}"
                      alt=""
                      class="desktop:w-[84px] desktop:h-[84px] mobile:w-[24px] mobile:h-[24px] mobile:mt-[3px] desktop:mt-[1px]"
                    />
                    <p
                      class="font-Yekan text-[#19bfd3] desktop:text-[32px] font-bold mobile:text-[8px] desktop:mr-[20px] desktop:mt-[20px] mobile:mt-[10px] mobile:mr-[2px]"
                    >
                       ${item.number1}
                    </p>
                    <p
                      class="font-Yekan desktop:text-[12px] mobile:text-[3px] text-[#3f4064] desktop:mt-[32px] desktop:mr-[12px] mobile:mr-[2px] mobile:mt-[12px] line-clamp-1"
                    >
                    ${item.title1}
                    </p>
                  </div>
                  <div
                    class="w-[65%] desktop:h-[1px] mobile:h-[0.5px] bg-[#e0e0e2] desktop:mt-[10px] desktop:mb-[10px] desktop:mr-[100px] mobile:mb-[3px] mobile:mt-[3px] mobile:mr-[22px]"
                  ></div>
                  <div
                    class="w-[100%] desktop:h-[86px] mobile:h-[30px]  flex flex-row flex-wrap"
                  >
                    <img
                      src="${item.image2}"
                      alt=""
                      class="desktop:w-[84px] desktop:h-[84px] mobile:w-[26px] mobile:h-[26px] mobile:mt-[3px] desktop:mt-[1px]"
                    />
                    <p
                      class="font-Yekan text-[#19bfd3] desktop:text-[32px] font-bold mobile:text-[10px] desktop:mr-[20px] desktop:mt-[20px] mobile:mt-[8px] mobile:mr-[5px]"
                    >
                      ${item.number2}
                    </p>
                    <p
                      class="font-Yekan desktop:text-[12px] text-[#3f4064] desktop:mt-[32px] desktop:mr-[12px] mobile:text-[2.8px] line-clamp-1 mobile:mr-[2px] mobile:mt-[12px]"
                    >
                      ${item.title2}
                    </p>
                  </div>
                  <div
                    class="w-[70%] desktop:h-[1px] bg-[#e0e0e2] desktop:mt-[10px] desktop:mb-[10px] mobile:h-[0.5px] mobile:mb-[3px] mobile:mt-[3px] mobile:mr-[22px] desktop:mr-[85px]"
                  ></div>
                  <div
                    class="w-[100%] desktop:h-[86px] mobile:h-[30px]  flex flex-row flex-wrap"
                  >
                    <img
                      src="${item.image3}"
                      alt=""
                      class="desktop:w-[84px] desktop:h-[84px] mobile:w-[26px] mobile:h-[26px] mobile:mt-[3px] desktop:mt-[1px]"
                    />
                    <p
                      class="font-Yekan text-[#19bfd3] desktop:text-[32px] font-bold mobile:text-[10px] desktop:mr-[20px] desktop:mt-[20px] mobile:mt-[8px] mobile:mr-[5px]"
                    >
                       ${item.number3}
                    </p>
                    <p
                      class="font-Yekan desktop:text-[12px] text-[#3f4064] desktop:mt-[32px] desktop:mr-[12px] mobile:text-[2.8px] line-clamp-1 mobile:mr-[1px] mobile:mt-[12px]"
                    >
                      ${item.title3}
                    </p>
                  </div>
                </div>
              </div> `;
    });
    document.querySelector(".Bestsells_wrapper").innerHTML =
      bestsells.join(" ");
  } catch (error) {
    console.log(error.message);
  }
};
export default Bestsells;
