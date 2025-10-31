const Downloaddigikala= async () => {
  let downloaddigikala = "";
  try {
    let data = await fetch("https://mehrsaabr.github.io/digikala-web3/db.json");
    let res = await data.json();
    downloaddigikala = res.Downloaddigikala.map((item) => {
      return `            <img src="${item.image}" alt="" class="desktop:w-[44px] desktop:h-[44px] mobile:w-[16px] mobile:h-[16px]" />
            <p class="desktop:text-[21px] font-Yekan text-[#fff] mobile:text-[7px] desktop:pt-[6px] mobile:pt-[2px]">${item.title}</p>`;
    });
    document.querySelector(".downloaddigikala_wrapper").innerHTML = downloaddigikala.join(" ");
  } catch (error) {
    console.log(error.message);
  }
};
export default Downloaddigikala;
