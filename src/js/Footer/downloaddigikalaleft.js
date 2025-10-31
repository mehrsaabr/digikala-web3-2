const Downloaddigikalaleft= async () => {
  let downloaddigikalaleft= "";
  try {
    let data = await fetch("https://mehrsaabr.github.io/digikala-web3/db.json");
    let res = await data.json();
    downloaddigikalaleft = res.Downloaddigikalaleft.map((item) => {
      return `<img src="${item.image}" alt="" class=" mobile:w-[50px] mobile:h-[14px] desktop:w-[142px] desktop:h-[44px]" />`;
    });
    document.querySelector(".downloaddigikalaleft_wrapper").innerHTML = downloaddigikalaleft.join(" ");
  } catch (error) {
    console.log(error.message);
  }
};
export default Downloaddigikalaleft;
