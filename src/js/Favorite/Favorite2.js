const Favorite2 = async () => {
  let favorite2 = "";
  try {
    let data = await fetch("https://mehrsaabr.github.io/digikala-web3/db.json");
    let res = await data.json();
    favorite2 = res.Favorite2.map((item) => {
      return `        <div class="desktop:w-[320px] h-[100%] mobile:w-[82px]">
          <div class="desktop:h-[90px] w-[100%] mobile:h-[25px]">
            <p
              class="font-Yekan font-bold text-[#23254e] desktop:pt-[15px] desktop:mr-[20px] desktop:text-[16px] mobile:text-[5px] mobile:pt-[5px] mobile:pr-[5px] "
            >
              ${item.title1}
            </p>
            <p
              class="font-Yekan desktop:text-[12px] desktop:pt-[10px] desktop:mr-[20px] text-[#81858b] mobile:text-[3.5px] mobile:pt-[3px] mobile:pr-[5px]"
            >
              ${item.title2}
            </p>
          </div>
          <div class="w-[100%] desktop:h-[290px] mobile:h-[80px]">
            <div
              class="w-[100%] h-[46%] desktop:mb-[15px] flex flex-row flex-wrap justify-around"
            >
              <img
                src="${item.image1}"
                alt=""
                class="desktop:w-[130px] desktop:h-[130px] mobile:w-[35px] mobile:h-[35px]"
              />
              <img
                src="${item.image2}"
                alt=""
                class="desktop:w-[130px] desktop:h-[130px] mobile:w-[35px] mobile:h-[35px]"
              />
            </div>
            <div
              class="w-[90%] mx-auto desktop:h-[1px] mobile:h-[0.5px] bg-[#eeeeee] mobile:mt-[2px] desktop:mb-[10px]"
            ></div>
            <div
              class="w-[100%] h-[46%] flex flex-row flex-wrap justify-around mobile:mt-[4px]"
            >
              <img
                src="${item.image3} "
                alt=""
                class="desktop:w-[130px] desktop:h-[130px] mobile:w-[35px] mobile:h-[35px]"
              />
              <img
                src="${item.image4}"
                alt=""
                class="desktop:w-[130px] desktop:h-[130px] mobile:w-[35px] mobile:h-[35px]"
              />
            </div>
          </div>
          <div
            class="w-[100%] desktop:h-[25px] mobile:h-[8px] desktop:mt-[8px] flex flex-row flex-wrap mobile:mt-[4px] desktop:gap-[4px] mobile:gap-[2px]"
          >
            <p
              class="font-Yekan desktop:text-[12px] mobile:text-[4px] mobile:mt-[1px] text-[#19bfd3] desktop:mr-[140px] mobile:mr-[30px] desktop:mt-[3px]"
            >
              ${item.text}
            </p>
            <img
              src="${item.svg}"
              alt=""
              class="desktop:w-[18px] desktop:h-[18px] mobile:h-[5px] mobile:w-[5px] mobile:mt-[1px] "
            />
          </div>
        </div>
        <div
          class="desktop:w-[1px] mobile:w-[0.5px] h-[100%] bg-[#eeeeee] last:hidden"></div> `;
    });
    document.querySelector(".favorite2_wrapper").innerHTML = favorite2.join(" ");
    
  } catch (error) {
    console.log(error.message);
  }
};
export default Favorite2;


