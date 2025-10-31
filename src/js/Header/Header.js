const Header = async () => {
  let header = "";
  try {
    let data = await fetch("https://mehrsaabr.github.io/digikala-web3/db.json");
    let res = await data.json();
    header = res.header.map((item) => {
      return `
            <img class="desktop:w-[20px] desktop:h-[20px] mobile:w-[5px] mobile:h-[5px] desktop:mr-[12px] 
            desktop:mt-[13px] mobile:mr-[5px] mobile:mt-[4px]" 
            src="${item.img}" alt="">
                <p class=" desktop:pt-[3px] font-Yekan desktop:mt-[10px] desktop:mr-[5px] text-[#62666d] mobile:text-[4px] mobile:mt-[4px] desktop:text-[14px] ">${item.name}</p>`;
    });
    document.querySelector(".header-api").innerHTML = header.join(" ");
  } catch (error) {
    console.log(error.message);
  }
};
export default Header;
