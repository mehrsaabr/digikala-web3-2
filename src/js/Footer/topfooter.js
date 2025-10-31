const Topfooter = async () => {
  let topfooter = "";
  try {
    let data = await fetch("https://mehrsaabr.github.io/digikala-web3/db.json");
    let res = await data.json();
    topfooter = res.Topfooter.map((item) => {
      return `         <div
          class="w-[98%] desktop:h-[40px] mobile:h-[15px] 
           absolute desktop:mr-[16px] flex flex-row flex-wrap justify-between  "
        >
          <img
            src="${item.image1}"
            alt=""
            class="desktop:h-[30px] desktop:w-[195px] mobile:h-[10px] mobile:w-[85px] desktop:mt-[6px] mobile:mt-[2px]"
          />
          <div
            class="h-[100%] desktop:w-[140px] mobile:w-[50px] desktop:border-[1px] border-[#e0e0e2] mobile:border-[0.5px] desktop:rounded-[8px] mobile:rounded-[3px] flex flex-row flex-wrap "
          >
            <a
              href="#top"
              class="font-Yekan text-[#a1a3a8] desktop:text-[12px] mobile:text-[4.5px] desktop:mt-[10px] desktop:mr-[12px] mobile:mt-[3px] mobile:mr-[4px] "
              >${item.title}</a
            >
            <img
              src="${item.svg}"
              alt=""
              class="desktop:w-[24px] desktop:h-[24px] desktop:mt-[6px] desktop:mr-[12px] mobile:w-[9px] mobile:h-[9px] mobile:mt-[2px] mobile:mr-[4px]"
            />
          </div>
        </div>`;
    });
    document.querySelector(".topfooter_wrapper").innerHTML = topfooter.join(" ");
  } catch (error) {
    console.log(error.message);
  }
};
export default Topfooter;
