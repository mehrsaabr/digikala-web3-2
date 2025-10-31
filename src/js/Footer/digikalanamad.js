const Digikalanamad = async () => {
  let digikalanamad = "";
  try {
    let data = await fetch("https://mehrsaabr.github.io/digikala-web3/db.json");
    let res = await data.json();
    digikalanamad = res.Digikalanamad.map((item) => {
      return ` <div
                class="desktop:w-[110px] desktop:h-[110px] mobile:w-[30px] mobile:h-[30px] desktop:rounded-[8px] mobile:rounded-[4px] desktop:border-[1px] mobile:border-[0.5px] border-[#e0e0e2] desktop:mr-[6px]"
              >
                <img
                  src="${item.image}"
                  alt=""
                  class="desktop:w-[75px] desktop:h-[75px] mx-auto desktop:mt-[16px] mobile:mt-[5px] mobile:w-[20px] mobile:h-[20px]"
                />
              </div>`;
    });
    document.querySelector(".digikalanamad_wrapper").innerHTML =digikalanamad.join(" ");
  } catch (error) {
    console.log(error.message);
  }
};
export default Digikalanamad;
