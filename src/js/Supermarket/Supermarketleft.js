const Supermarketleft = async () => {
  let supermarketleft = "";
  try {
    let data = await fetch("https://mehrsaabr.github.io/digikala-web3/db.json");
    let res = await data.json();
    supermarketleft = res.Supermarketleft.map((item) => {
      return `          <div
            class="desktop:w-[70px] desktop:h-[70px] mobile:w-[21px] mobile:h-[25px] desktop:mr-[20px] desktop:mt-[30px] mobile:mt-[8px] mobile:mr-[5px]"
          >
            <div
              class="desktop:w-[60px] desktop:h-[60px] rounded-[50%] bg-white mobile:w-[20px] mobile:h-[20px] desktop:mr-[5px] absolute"
            >
              <img
                src="${item.image}"
                alt=""
                class="desktop:w-[58px] desktop:h-[58px] mobile:w-[18px] mobile:h-[18px] rounded-[50%] mx-auto object-cover"
              />
            </div>
            <div
              class="desktop:w-[35px] desktop:h-[18px] bg-[#d32f2f] desktop:rounded-[20px] relative desktop:mt-[46px] mobile:h-[5px] mobile:w-[10px] mobile:rounded-[8px] mobile:text-[4px] mobile:mt-[16px]"
            >
              <p
                class="font-Yekan text-white desktop:text-[12px] font-bold desktop:mr-[4px] desktop:pt-[2px] mobile:text-[3.5px] mobile:mr-[1px]"
              >
                ${item.title}
              </p>
            </div>
          </div>
          `;
    });
    document.querySelector(".Supermarketleft_wrapper").innerHTML =
      supermarketleft.join(" ");
  } catch (error) {
    console.log(error.message);
  }
};
export default Supermarketleft;
