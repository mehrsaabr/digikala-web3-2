const Right = async () => {
  let right = "";
  try {
    let data = await fetch("https://mehrsaabr.github.io/digikala-web3/db.json");
    let res = await data.json();
    right = res.Right.map((item) => {
      return `            <img
              class="desktop:w-[20px] desktop:h-[20px] mobile:w-[6px] mobile:h-[6px] desktop:mr-[40px] desktop:mt-[13px] mobile:mt-[4px] mobile:mr-[5px] "
              alt=""
              src="${item.img}"
            />
            <p
              class="desktop:pt-[3px] font-Yekan desktop:mt-[10px] desktop:mr-[5px] text-[#fa7b31] desktop:text-[14px] mobile:text-[4px] mobile:mt-[4px]"
            >
              ${item.name}
            </p>`;
    });
    document.querySelector(".right-api").innerHTML = right.join(" ");
  } catch (error) {
    console.log(error.message);
  }
};
export default Right;
