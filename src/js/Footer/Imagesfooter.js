const Imagefooter = async () => {
  let imagefooter = "";
  try {
    let data = await fetch("https://mehrsaabr.github.io/digikala-web3/db.json");
    let res = await data.json();
    imagefooter = res.Imagefooter.map((item) => {
      return `
            <div class="desktop:w-[120px] h-[100%]  mobile:w-[45px] ">
              <img
                src="${item.image}"
                alt=""
                class="desktop:w-[56px] desktop:h-[56px] mx-auto mobile:w-[20px] mobile:h-[20px]"
              />
              <p class="font-Yekan text-[#3f4064] desktop:text-[11px] desktop:pt-[10px] mobile:text-[4px] mobile:pt-[5px] text-center"> ${item.title}</p>
            </div>`;
    });
    document.querySelector(".imagefooter_wrapper").innerHTML = imagefooter.join(" ");
  } catch (error) {
    console.log(error.message);
  }
};
export default Imagefooter;
