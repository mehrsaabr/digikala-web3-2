const Photo3= async () => {
  let photo3= "";
  try {
    let data = await fetch("https://mehrsaabr.github.io/digikala-web3/db.json");
    let res = await data.json();
    photo3= res.Photo3.map((item) => {
      return `<img src="${item.image}" alt="${item.alt}" class="desktop:w-[660px] desktop:h-[265px] desktop:rounded-[15px] mobile:rounded-[6px] mobile:w-[170px] mobile:h-[83px] mx-auto"> `;
    });
    document.querySelector(".Photo3_wrapper").innerHTML =photo3.join(" ");
  } catch (error) {
    console.log(error.message);
  }
};
export default Photo3;
