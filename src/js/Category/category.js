const Category = async () => {
  let category = "";
  try {
    let data = await fetch("https://mehrsaabr.github.io/digikala-web3/db.json");
    let res = await data.json();
    category = res.Category.map((item) => {
      return `      <div class="desktop:w-[120px] mobile:w-[30px] h-[100%]">
            <div
              class="desktop:w-[52px] desktop:h-[52px] mobile:w-[18px] mobile:h-[18px] mx-auto desktop:mt-[10px] mobile:mt-[4px]"
            >
              <img
                class="rounded-[50%]"
                src="${item.image}"
                alt="${item.alt}"
              />
            </div>
            <p
              class="font-Yekan desktop:text-[12px] desktop:pt-[8px] mobile:text-[4px] mobile:pt-[3px]  text-[#3f4064] text-center "
            >
              ${item.title}
            </p>
          </div>`;
    });
    document.querySelector(".category_wrapper").innerHTML = category.join(" ");
  } catch (error) {
    console.log(error.message);
  }
};
export default Category;
