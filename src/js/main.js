import "../css/custom.css";
import "../css/output.css";
import "../swiper/swiper-bundle.min.css";
import "../swiper/swiper-bundle.min";
import "../swiper/swiper-bundle.min.css";
import "../swiper/swiper-bundle.min";
import "../swiper/swiper-bundle.min.css";
import "../swiper/swiper-bundle.min";
import "../swiper/swiper-bundle.min.css";
import "../swiper/swiper-bundle.min";
import "../swiper/swiper-bundle.min.css";
import "../swiper/swiper-bundle.min";
import "../swiper/swiper-bundle.min.css";
import "../swiper/swiper-bundle.min";
import Header from "./Header/Header";
import Right from "./Header/Right";
import Story from "./Story/story";
import Slider from "./Slider/slider";
import Category from "./Category/category";
import Hotsliderright from "./Hotslider/Hotslider-right";
import Hotsliderleft from "./Hotslider/Hotslider-left";
import Photo1 from "./Photo1/Photo";
import Supermarketright from "./Supermarket/Supermarketright";
import Supermarketleft from "./Supermarket/Supermarketleft";
import Photo2 from "./Photo2/Photo2";
import Dastebandi from "./Dastebandi/Dastebandi";
import Photo3 from "./photo3/photo3";
import Brands from "./Brands/Brands";
import Photo4 from "./photo4/photo4";
import Favorite from "./Favorite/Favorite";
import Bestsells from "./Bestsells/bestsells";
import Favorite2 from "./Favorite/Favorite2";
import Montakhab from "./Montakhab/Montakhab";
import Montakhab3 from "./Montakhab/Montakhab3";
import Montakhab2 from "./Montakhab/Montakhab2";
import Recenthot from "./RecentHot/Recenthot";
import Magezine from "./Magezine/Magezine";
import Topfooter from "./Footer/topfooter";
import Centerfooter from "./Footer/center";
import Imagefooter from "./Footer/Imagesfooter";
import Withdigikala from "./Footer/withdigikala";
import Digikalasupport from "./Footer/digikalasupport";
import Digikalaguide from "./Footer/digikalaguide";
import Digikalamedia from "./Footer/digikalamedia";
import Downloaddigikala from "./Footer/downloaddigikala";
import Downloaddigikalaleft from "./Footer/downloaddigikalaleft";
import Digikalanamad from "./Footer/digikalanamad";
import Digikalaend from "./Footer/digikalaend";
import Digikalaend2 from "./Footer/digikalaend2";
Header();
Right();
Story();
Slider();
Category();
Hotsliderright();
Hotsliderleft();
Photo1();
Supermarketright();
Supermarketleft();
Photo2();
Dastebandi();
Photo3();
Brands();
Photo4();
Favorite();
Bestsells();
Favorite2();
Montakhab();
Montakhab3();
Montakhab2();
Recenthot();
Magezine();
Topfooter();
Centerfooter();
Imagefooter();
Withdigikala();
Digikalasupport();
Digikalaguide();
Digikalamedia();
Downloaddigikala();
Downloaddigikalaleft();
Digikalanamad();
Digikalaend();
Digikalaend2();
function executeStory() {
  var swiper = new Swiper(".mySwiper", {
    slidesPerView: 13,
    spaceBetween: 5,
    autoplay: {
      delay: 2500,
      disableOnInteraction: false,
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: ".story-button-next",
      prevEl: ".story-button-prev",
    },
    initialSlide: 6,
  });
}
async function all_data() {
  await Header();
  await Right();
  await Story();
  executeStory();
}

all_data();

function executeSlider() {
  var swiper = new Swiper(".mySlider", {
    slidesPerView: 1,
    spaceBetween: 20,
    centeredSlides: true,
    autoplay: {
      delay: 2500,
      disableOnInteraction: false,
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: ".slider-button-next",
      prevEl: ".slider-button-prev",
    },
  });
}
async function all_slide() {
  await Header();
  await Right();
  await Story();
  await Slider();
  executeStory();
  executeSlider();
}
all_slide();

var swiper = new Swiper(".myHotslider", {
  breakpoints: {
    340: {
      slidesPerView: 6,
      spaceBetween: 10,
    },

    1024: {
      slidesPerView: 7.25,
      spaceBetween: 30,
    },
  },
  navigation: {
    nextEl: ".hotslider-button-next",
    prevEl: ".hotslider-button-prev",
  },
  initialSlide: 3,
});

var swiper = new Swiper(".myDastebandi", {
  breakpoints: {
    340: {
      slidesPerView: 6,
      spaceBetween: 10,
    },

    1024: {
      slidesPerView: 7.5,
      spaceBetween: 30,
    },
  },
  navigation: {
    nextEl: ".dastebandi-button-next",
    prevEl: ".dastebandi-button-prev",
  },
});

var swiper = new Swiper(".myBrands", {
  breakpoints: {
    340: {
      slidesPerView: 7.5,
      spaceBetween: 10,
    },

    1024: {
      slidesPerView: 9.5,
      spaceBetween: 30,
    },
  },
  navigation: {
    nextEl: ".brands-button-next",
    prevEl: ".brands-button-prev",
  },
  initialSlide: 3,
});

var swiper = new Swiper(".myBestsells", {
  breakpoints: {
    340: {
      slidesPerView: 4,
      spaceBetween: 10,
    },

    1024: {
      slidesPerView: 4,
      spaceBetween: 30,
    },
  },
  navigation: {
    nextEl: ".bestsells-button-next",
    prevEl: ".bestsells-button-prev",
  },
});
