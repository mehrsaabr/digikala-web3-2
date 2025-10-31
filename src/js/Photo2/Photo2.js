const Photo2= async () => {
  let photo2 = "";
  try {
    let data = await fetch("https://mehrsaabr.github.io/digikala-web3/db.json");
    let res = await data.json();
    photo2= res.Photo2.map((item) => {
      return `<img src="${item.image}" alt="${item.alt}" class="desktop:w-[322px] desktop:h-[245px] desktop:rounded-[15px] mobile:rounded-[6px] mobile:w-[84px] mobile:h-[60px] mx-auto"> `;
    });
    document.querySelector(".Photo2_wrapper").innerHTML =photo2.join(" ");
  } catch (error) {
    console.log(error.message);
  }
};
export default Photo2;
