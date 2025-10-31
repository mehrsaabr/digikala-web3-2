const Digikalasupport = async () => {
  let digikalasupport = "";
  try {
    let data = await fetch("https://mehrsaabr.github.io/digikala-web3/db.json");
    let res = await data.json();
    digikalasupport = res.Digikalasupport.map((item) => {
      return `            <p
              class="font-Yekan desktop:text-[14px] text-[#81858b] mobile:text-[4px] desktop:mt-[16px] desktop:mr-[10px] mobile:mt-[6px] mobile:mr-[6px]"
            >
              ${item.title}
            </p> `;
    });
    document.querySelector(".digikalasupport_wrapper").innerHTML = digikalasupport.join(" ");
  } catch (error) {
    console.log(error.message);
  }
};
export default Digikalasupport;
