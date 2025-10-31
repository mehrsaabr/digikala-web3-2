const Magezine = async () => {
  let magezine = "";
  try {
    let data = await fetch("https://mehrsaabr.github.io/digikala-web3/db.json");
    let res = await data.json();
    magezine = res.Magezine.map((item) => {
      return `        <div
          class="desktop:w-[322px] h-[100%] mobile:w-[84px] desktop:border-[2px] border-[#e0e0e2] mobile:border-[0.5px] desktop:rounded-[12px] mobile:rounded-[4px]"
        ><img src="${item.image}" alt="" class="desktop:rounded-t-[12px] mobile:rounded-t-[4px]">
        <p class="font-Yekan desktop:text-[13px] mobile:text-[3.5px] desktop:pt-[10px] desktop:pr-[10px] mobile:pt-[2px] mobile:pr-[4px]">${item.title}</p>
      </div> `;
    });
    document.querySelector(".magezine_wrapper").innerHTML = magezine.join(" ");
  } catch (error) {
    console.log(error.message);
  }
};
export default Magezine;
