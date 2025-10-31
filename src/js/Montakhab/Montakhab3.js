const Montakhab3 = async () => {
  let montakhab3 = "";
  try {
    let data = await fetch("https://mehrsaabr.github.io/digikala-web3/db.json");
    let res = await data.json();
    montakhab3 = res.Montakhab3.map((item) => {
      return `    
          <div
            class="desktop:w-[218px] h-[100%]  mobile:w-[55px]"
          >
            <img
              src="${item.image1}"
              alt=""
              class="desktop:w-[150px] desktop:h-[150px] mobile:w-[40px] mobile:h-[40px] mx-auto"
            />
            <div
              class="w-[100%] desktop:h-[30px] mobile:h-[10px] desktop:mt-[15px] flex flex-row flex-wrap justify-between mobile:mt-[6px]"
            >
              <div
                class="desktop:w-[35px] desktop:h-[20px] bg-[#d32f2f] desktop:rounded-[16px] desktop:mr-[15px] mobile:w-[12px] desktop:mt-[4px] mobile:h-[6px] mobile:rounded-[4px] mobile:mt-[2px] mobile:mr-[4px]"
              >
                <p
                  class="text-[#fff] desktop:text-[13px] font-bold desktop:mr-[7px] desktop:mt-[2px] font-Yekan mobile:mr-[2.5px] mobile:text-[4.5px]"
                >
                 ${item.percent}
                </p>
              </div>
              <div
                class="desktop:w-[100px] h-[100%]  flex flex-row flex-wrap desktop:gap-[5px] mobile:gap-[2px] mobile:w-[30px]"
              >
                <p
                  class="font-Yekan text-[#3f4064] font-bold desktop:text-[15px] mobile:text-[5px] mobile:mt-[1px]"
                >
                  ${item.realprice}
                </p>
                <img
                  src="./src/images/hotslider/toman.svg"
                  alt=""
                  class="desktop:w-[18px] desktop:h-[18px] mobile:w-[6px] mobile:h-[6px] mobile:mt-[1px]"
                />
              </div>
            </div>
            <div
              class="desktop:w-[70px] desktop:h-[30px] mobile:w-[25px] mobile:h-[8px] desktop:mr-[120px] mobile:mr-[27px]"
            >
              <p
                class="text-[#c0c2c5] desktop:text-[14px] mobile:text-[4px] line-through desktop:mr-[5px] mobile:mr-[4px] font-Yekan desktop:pt-[5px] mobile:pt-[1px] "
              >
                ${item.discountprice}
              </p>
            </div>
          </div>
          <div
            class="desktop:h-[245px] mobile:h-[93px] mobile:mt-[-15px] desktop:w-[1px] mobile:w-[0.5px] bg-[#e0e0e2] last:hidden desktop:mt-[-20px] "
          ></div>`;
    });
    document.querySelector(".montakhab3-api").innerHTML = montakhab3.join(" ");
  } catch (error) {
    console.log(error.message);
  }
};
export default Montakhab3;
