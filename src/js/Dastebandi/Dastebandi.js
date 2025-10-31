const Dastebandi = async () => {
  let dastebandi = "";
  try {
    let data = await fetch("https://mehrsaabr.github.io/digikala-web3/db.json");
    let res = await data.json();
    dastebandi = res.Dastebandi.map((item) => {
      return `               <div class="swiper-slide ">
                <div
                  class="h-[100%] desktop:w-[180px] mobile:w-[55px]"
                >
                  <div class="w-[100%] h-[50%] ">
                    <div
                      class="desktop:w-[135px] desktop:h-[160px]  mx-auto mobile:w-[40px] mobile:h-[50px]"
                    >
                      <img
                        src="${item.image1}"
                        alt=""
                        class="rounded-[50%] desktop:w-[100px] desktop:h-[100px] mobile:w-[35px] mobile:h-[35px] mx-auto"
                      />
                      <p
                        class="text-center font-Yekan desktop:text-[12px] mobile:text-[4px] font-bold desktop:mt-[5px] mobile:mt-[2px]"
                      >
                       ${item.title1}
                      </p>
                    </div>
                  </div>
                  <div class="w-[100%] h-[50%] ">
                    <div
                      class="desktop:w-[135px] desktop:h-[160px]  mx-auto mobile:w-[40px] mobile:h-[50px]"
                    >
                      <img
                        src="${item.image2}"
                        alt=""
                        class="rounded-[50%] desktop:w-[100px] desktop:h-[100px] mobile:w-[35px] mobile:h-[35px] mx-auto"
                      />
                      <p
                        class="text-center font-Yekan desktop:text-[12px] mobile:text-[4px] font-bold desktop:mt-[5px] mobile:mt-[2px]"
                      >
                        ${item.title2}
                      </p>
                    </div>
                  </div>
                </div>
              </div>`;
    });
    document.querySelector(".dastebandi_wrapper").innerHTML =
      dastebandi.join(" ");
  } catch (error) {
    console.log(error.message);
  }
};
export default Dastebandi;
