const Digikalaend2 = async () => {
  let digikalaend2 = "";
  try {
    let data = await fetch("https://mehrsaabr.github.io/digikala-web3/db.json");
    let res = await data.json();
    digikalaend2 = res.Digikalaend2.map((item) => {
      return `            <div class="desktop:w-[185px] desktop:h-[80px] mobile:w-[48px] mobile:h-[30px]  relative">
              <img src="${item.image}" alt="" class="desktop:w-[120px] desktop:h-[20px] mx-auto desktop:m-[30px] absolute mobile:w-[42px] mobile:h-[8px] mobile:mt-[10px] mobile:mr-[4px]" />
            </div>
                      <div
            class="h-[100%] desktop:w-[1px] mobile:w-[0.5px] bg-[#c9c9c9] last:hidden"
          ></div>`;
    });
    document.querySelector(".digikalaend2_wrapper").innerHTML =
      digikalaend2.join(" ");
  } catch (error) {
    console.log(error.message);
  }
};
export default Digikalaend2;
