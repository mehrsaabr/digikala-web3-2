const Story = async () => {
  let story = "";
  try {
    let data = await fetch("https://mehrsaabr.github.io/digikala-web3/db.json");
    let res = await data.json();
    story = res.Story.map((item) => {
      return `<div class="swiper-slide flex items-center justify-center text-center desktop:text-[18px] mobile:text-[5px] bg-white desktop:w-[84px] desktop:h-[140px] mobile:w-[35px] mobile:h-[60px]">
              <img class="desktop:w-[74px] desktop:h-[74px] mobile:w-[22px] mobile:h-[22px] rounded-[50%]  desktop:border-[3px] border-[#9c099c] mx-auto desktop:mt-[5px] object-cover" 
              src="${item.image}" alt="${item.alt}">
                        <p class="font-Yekan desktop:text-[12px] mobile:text-[3px] text-[#23254e] desktop:leading-[20px] line-clamp-2 desktop:pt-[10px] mobile:pt-[3px]">${item.title}</p>
              </div> `;
    });
    document.querySelector(".story_wrapper").innerHTML = story.join(" ");
  } catch (error) {
    console.log(error.message);
  }
};
export default Story;
