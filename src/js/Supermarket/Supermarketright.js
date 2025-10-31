const Supermarketright = async () => {
  let supermarketright = "";
  try {
    let data = await fetch("https://mehrsaabr.github.io/digikala-web3/db.json");
    let res = await data.json();
    supermarketright = res.Supermarketright.map((item) => {
      return `          <img
            src="${item.image}"
            alt=""
            class="desktop:w-[67px] desktop:h-[62px] mobile:w-[22px] mobile:h-[20px] desktop:mt-[30px] mobile:mt-[10px]"
          />
          <img
            src="${item.svg}"
            alt=""
            class="mobile:w-[80px] mobile:h-[25px] mobile:mt-[8px] desktop:w-[280px] desktop:h-[27px] desktop:mt-[48px]"
          />
          <div
            class="desktop:w-[100px] desktop:h-[25px] desktop:rounded-[20px] bg-[#029a49] mobile:w-[28px] mobile:h-[8px] mobile:rounded-[8px] desktop:mt-[50px] mobile:mt-[17px]"
          >
            <p
              class="desktop:text-[14px] text-white font-Yekan text-center font-bold mobile:text-[4px] mobile:pt-[1px] desktop:pt-[2px]"
            >
              ${item.title}
            </p>
          </div>`;
    });
    document.querySelector(".Supermarketright_wrapper").innerHTML =
      supermarketright.join(" ");
  } catch (error) {
    console.log(error.message);
  }
};
export default Supermarketright;
