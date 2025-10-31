const Centerfooter = async () => {
  let centerfooter = "";
  try {
    let data = await fetch("https://mehrsaabr.github.io/digikala-web3/db.json");
    let res = await data.json();
    centerfooter = res.Centerfooter.map((item) => {
      return `          <div
            class="w-[98%] desktop:h-[28px] mobile:h-[10px]  mx-auto flex flex-row flex-wrap"
          >
            <p
              class="text-[#3f4064] font-Yekan desktop:text-[13px] desktop:pt-[5px] mobile:text-[5px] mobile:pt-[2px] mobile:mr-[8px]"
            >
              ${item.title1}
            </p>
            <div
              class="bg-[#a1a3a8] desktop:w-[2px] desktop:h-[12px] desktop:mt-[8px] desktop:mr-[20px] mobile:w-[1px] mobile:h-[4px] mobile:mr-[8px] mobile:mt-[3px]"
            ></div>
            <p
              class="text-[#3f4064] font-Yekan desktop:text-[13px] desktop:pt-[5px] mobile:text-[5px] mobile:pt-[2px] desktop:mr-[20px] mobile:mr-[8px]"
            >
              ${item.title2}
            </p>
            <div
              class="bg-[#a1a3a8] desktop:w-[2px] desktop:h-[12px] desktop:mt-[8px] desktop:mr-[20px] mobile:w-[1px] mobile:h-[4px] mobile:mr-[8px] mobile:mt-[3px]"
            ></div>
            <p
              class="text-[#3f4064] font-Yekan desktop:text-[13px] desktop:pt-[5px] mobile:text-[5px] mobile:pt-[2px] desktop:mr-[20px] mobile:mr-[8px] "
            >
              ${item.title3}
            </p>
          </div>
        </div>`;
    });
    document.querySelector(".centerfooter_wrapper").innerHTML = centerfooter.join(" ");
  } catch (error) {
    console.log(error.message);
  }
};
export default Centerfooter;
