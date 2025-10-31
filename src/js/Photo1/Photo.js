const Photo1= async () => {
  let photo1 = "";
  try {
    let data = await fetch("https://mehrsaabr.github.io/digikala-web3/db.json");
    let res = await data.json();
    photo1= res.Photo1.map((item) => {
      return `<img src="${item.image}" alt="${item.alt}" class="desktop:w-[322px] desktop:h-[245px] desktop:rounded-[15px] mobile:rounded-[6px] mobile:w-[84px] mobile:h-[60px]"> `;
    });
    document.querySelector(".Photo_wrapper").innerHTML =photo1.join(" ");
  } catch (error) {
    console.log(error.message);
  }
};
export default Photo1;
