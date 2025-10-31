const Digikalamedia = async () => {
  let digikalamedia = "";
  try {
    let data = await fetch("https://mehrsaabr.github.io/digikala-web3/db.json");
    let res = await data.json();
    digikalamedia = res.Digikalamedia.map((item) => {
      return `<img src="${item.image}" alt="" class="desktop:w-[55px] desktop:h-[55px] mobile:w-[16px] mobile:h-[16px]">`;
    });
    document.querySelector(".digikalamedia_wrapper").innerHTML = digikalamedia.join(" ");
  } catch (error) {
    console.log(error.message);
  }
};
export default Digikalamedia;
