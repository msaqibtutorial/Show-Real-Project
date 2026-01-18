var product = [
    {
        name: "white chair",
        headline: "soft like cloud",
        price: "15000",
        image: "https://images.unsplash.com/photo-1592078615290-033ee584e267?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGNoYWlyfGVufDB8fDB8fHww",

    },
    {
        name: "blue chair",
        headline: "soft like cloud",
        price: "12000",
        image: "https://images.unsplash.com/photo-1503602642458-232111445657?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y2hhaXJ8ZW58MHx8MHx8fDA%3D",

    },
    {
        name: "Traditional chair",
        headline: "soft like stool.",
        price: "10000",
        image: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2hhaXJ8ZW58MHx8MHx8fDA%3D",

    }
]



var popular = [
    {
        name: "Red chair",
        headline: "soft like cloud",
        price: "16000",
        image: "https://images.unsplash.com/photo-1617582907226-c49e2d8200d9?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzR8fGNoYWlyfGVufDB8fDB8fHww",

    },
    {
        name: "Black chair",
        headline: "soft like cloud",
        price: "11000",
        image: "https://images.unsplash.com/photo-1647542507331-1f630edb4887?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE0fHx8ZW58MHx8fHx8",

    },
    {
        name: "Yellow chair",
        headline: "soft like stool.",
        price: "8000",
        image: "https://images.unsplash.com/photo-1620003039413-b519b3c12e4d?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDU3fHx8ZW58MHx8fHx8",

    }


]

function showdata() {
    var cluttr = "";
    product.forEach(function (prdct, indx) {

        const { image, name, headline, price } = prdct;

        cluttr += `<div class="product w-fit rounded-xl p-2 bg-White">
                <div class="image w-[14rem] h-[13rem] bg-zinc-200 rounded-xl overflow-hidden">
                <img  class="w-full h-full object-cover" src="${image}" alt="">
                </div>
                <div class="data w-full px-2 py-5">
                    <h1 class="font-semibold text-xl leading-none tracking-tight">${name}</h1>
                    <div class="flex justify-between w-full items-center mt-2">
                        <div class="w-1/2">
                            <h3 class="font-semibold opacity-20">${headline}.</h3>
                            <h4 class="font-semibold mt-2">$${price}</h4>
                        </div>
                        <button id=${indx} class="add w-10 h-10 rounded-full shader text-yellow-400"><i id=${indx}
                                class="add ri-add-line"></i></button>
                    </div>
                </div>
            </div>`;

        document.querySelector(".products").innerHTML = cluttr;
    })
}

showdata();



function showrealdata() {
    var clutter = "";
    popular.forEach(function (pplr) {
        const { name, image, price, headline } = pplr;

        clutter += `<div class="popular bg-white p-2 rounded-2xl flex items-start gap-3 w-[60%] flex-shrink-0">
                    <div class="w-20 h-20 bg-red-500 flex-shrink-0 rounded-2xl border-4 border-white overflow-hidden">
                        <img class="w-full h-full object-cover"
                            src="${image}"
                            alt="">
                    </div>
                    <div class="data py-2 w-full">
                        <h1 class="leading-none font-semibold">${name}</h1>
                        <h4 class="leading-none mt-2 text-sm font-semibold opacity-20">${headline}</h4>
                        <h4 class="mt-3 font-semibold text-zinc-500">$${price}</h4>
                    </div>
                </div>`;

        document.querySelector(".populars").innerHTML = clutter;
    })
}

showrealdata();

const cart = [];

function addtocart() {

    var prduct = document.querySelector(".products");
    prduct.addEventListener("click", function (e) {

        if (e.target.classList.contains('add')) {
            // console.log("add karo");
            cart.push(popular[e.target.id])
            console.log(cart);

            var cltter = "";
            cart.forEach(function (dta) {

                cltter += `<div class="flex gap-2 bd-white p-2 rounded-lg">
                <div class="w-10 h-10 flex-shrink-0 rounded-lg bg-red-500">
                <img class="w-full h-full object-cover" src="${dta.image}" />
                </div>
                <div>
                <h3 class="font-semibold">${dta.name}</h3>
                <h3 class="text-sm font-semibold opacity-80">$${dta.price}</h3>
                </div>
                </div>`;

            })

            console.log(cltter);
            document.querySelector(".cartexpnd").innerHTML = cltter;
        }
    })
}
addtocart();

var carticons = document.querySelector(".carticon");
carticons.addEventListener("click", function () {
    document.querySelector(".cartexpnd").style.display = "block";
})

