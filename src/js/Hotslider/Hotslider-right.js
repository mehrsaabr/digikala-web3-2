const Hotsliderright = async () => {
  let hotsliderright = "";
  try {
    let data = await fetch("https://mehrsaabr.github.io/digikala-web3/db.json");
    let res = await data.json();
    hotsliderright = res.Hotsliderright.map((item) => {
      return `<img
            class="desktop:w-[90px] desktop:h-[90px] mobile:w-[30px] mobile:h-[30px] mx-auto desktop:mt-[15px] mobile:mt-[6px] "
            src="${item.image1}"
            alt=""
          />
          <div
            class="flex items-center justify-center desktop:gap-[4px] mobile:gap-[1.5px] desktop:mt-[5px] mobile:mt-[2px]"
          >
            <!-- Seconds -->
            <div
              class="bg-white text-black desktop:w-[28px] desktop:h-[28px] flex items-center justify-center desktop:rounded-[6px] mobile:rounded-[2px] font-bold desktop:text-[13px] mobile:text-[4px] shadow-md mobile:w-[8px] mobile:h-[8px]"
              id="seconds"
            >
              00
            </div>
            <span
              class="font-bold text-white desktop:text-[16px] mobile:text-[8px] mobile:mb-[3px]"
              >:</span
            >

            <!-- Minutes -->
            <div
              class="bg-white text-black desktop:w-[28px] desktop:h-[28px] flex items-center justify-center desktop:rounded-[6px] mobile:rounded-[2px] font-bold desktop:text-[13px] mobile:text-[4px] shadow-md mobile:w-[8px] mobile:h-[8px]"
              id="minutes"
            >
              00
            </div>
            <!-- Hours -->
            <span
              class="font-bold text-white desktop:text-[16px] mobile:text-[8px] mobile:mb-[3px]"
              >:</span
            >
            <div
              class="bg-white text-black desktop:w-[28px] desktop:h-[28px] flex items-center justify-center desktop:rounded-[6px] mobile:rounded-[2px] font-bold desktop:text-[13px] mobile:text-[4px] shadow-md mobile:w-[8px] mobile:h-[8px]"
              id="hours"
            >
              00
            </div>
          </div>
          <img
            class="mx-auto desktop:w-[80px] desktop:h-[80px] mobile:h-[24px] mobile:w-[24px] desktop:mt-[10px] mobile:mt-[1px]"
            src="${item.image2}"
            alt=""
          />
          <div
            class="desktop:w-[90px] desktop:h-[30px] mx-auto mobile:w-[26px] mobile:h-[8px] flex flex-row flex-wrap"
          >
            <p
              class="font-Yekan desktop:text-[12px] mobile:text-[3.5px] text-[#fff] mx-auto desktop:pt-[16px] mobile:pt-[5px]"
            >${item.title}
            </p>
            <img
              src="${item.image3}"
              alt=""
              class="desktop:w-[22px] desktop:h-[22px] mobile:w-[6px] mobile:h-[6px] mobile:mt-[4.5px] desktop:mt-[12px]"
            />
          </div>`;
    });
    document.querySelector(".hotsliderright-api").innerHTML =
      hotsliderright.join(" ");
  } catch (error) {
    console.log(error.message);
  }
};
export default Hotsliderright;
