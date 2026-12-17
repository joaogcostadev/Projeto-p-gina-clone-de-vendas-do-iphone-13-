
/* =========================================================
   TROCA DA IMAGEM PRINCIPAL
   ========================================================= */

const buttons =
    document.querySelectorAll("#image-picker li");

const image =
    document.querySelector("#product-image");


/*
   Associação entre o ID da cor e o arquivo PNG.

   IMPORTANTE:
   As imagens da seção principal são as imagens
   deitadas.
*/

const imageFiles = {

    green: "img/iphone.green.webp",

    silver: "img/iphone.silver.webp",

    golden: "img/iphone.golden.webp",

    grafite: "img/iphone.grafite.webp",

    blue: "img/iphone.blue.webp"

};


/*
   Nome das cores para o ALT.
*/

const colorNames = {

    green: "Verde-Alpino",

    silver: "Prateado",

    golden: "Dourado",

    grafite: "Grafite",

    blue: "Azul-Sierra"

};


buttons.forEach((button) => {

    button.addEventListener("click", () => {

        /*
           Remove a seleção de todas as cores.
        */

        buttons.forEach((btn) => {

            btn.querySelector("button").setAttribute("aria-pressed", btn === button);
            const color =
                btn.querySelector(".color");

            color.classList.remove("selected");

        });


        /*
           Marca a cor selecionada.
        */

        const color =
            button.querySelector(".color");

        color.classList.add("selected");


        /*
           Descobre qual cor foi clicada.
        */

        const id =
            button.getAttribute("id");
        document.querySelector("#sel-color").value = id;


        /*
           Se o arquivo não existir na associação,
           não executa a troca.
        */

        if (!imageFiles[id]) {
            return;
        }


        /*
           Fade out.
        */

        image.classList.add("changing");


        setTimeout(() => {

            /*
               Troca a imagem.
            */

            image.setAttribute(
                "src",
                imageFiles[id]
            );


            /*
               Atualiza ALT.
            */

            image.setAttribute(
                "alt",
                `iPhone 13 Pro na cor ${colorNames[id]}`
            );


            /*
               Fade in.
            */

            image.classList.remove("changing");

        }, 300);

    });

});


/* =========================================================
   MENU HAMBÚRGUER
   ========================================================= */

const hamburger =
    document.querySelector("#hamburger");

const navbar =
    document.querySelector("#navbar");


function toggleMenu(force) {

    const isOpen =
        navbar.classList.toggle(
            "is-open",
            force
        );

    hamburger.classList.toggle(
        "is-open",
        isOpen
    );

    hamburger.setAttribute(
        "aria-expanded",
        isOpen
    );

    hamburger.setAttribute(
        "aria-label",
        isOpen
            ? "Fechar menu"
            : "Abrir menu"
    );
}


/*
   Clique no hambúrguer.
*/

hamburger.addEventListener(
    "click",
    () => toggleMenu()
);


/*
   Fecha o menu quando clicar em um link.
*/

document
    .querySelectorAll("#navbar a")
    .forEach((link) => {

        link.addEventListener(
            "click",
            () => toggleMenu(false)
        );

    });


/*
   Fecha o menu quando voltar para desktop.
*/

window.addEventListener(
    "resize",
    () => {

        if (window.innerWidth > 800) {

            toggleMenu(false);

        }

    }
);


/* =========================================================
   SCROLL REVEAL
   ========================================================= */

const revealElements =
    document.querySelectorAll(".reveal");


const revealObserver =
    new IntersectionObserver(

        (entries) => {

            entries.forEach(
                (entry) => {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target
                            .classList
                            .add("is-visible");

                        revealObserver
                            .unobserve(
                                entry.target
                            );
                    }

                }
            );

        },

        {
            threshold: 0.15
        }

    );


revealElements.forEach(
    (element) => {

        revealObserver.observe(
            element
        );

    }
);


/* =========================================================
   LIGHT / DARK MODE
   ========================================================= */

const themeToggleBtn =
    document.querySelector("#theme-toggle");

const themeIcon =
    document.querySelector("#theme-icon");

const root =
    document.documentElement;


const savedTheme =
    localStorage.getItem("theme");


/*
   Atualiza o ícone Lucide.
*/

function updateThemeIcon(theme) {

    if (theme === "dark") {

        /*
           Estamos no DARK MODE.

           Mostramos o SOL porque clicar nele
           levará para o LIGHT MODE.
        */

        themeIcon.setAttribute(
            "data-lucide",
            "sun"
        );

        themeToggleBtn.setAttribute(
            "aria-label",
            "Alternar para modo claro"
        );

        themeToggleBtn.setAttribute(
            "title",
            "Alternar para modo claro"
        );

    } else {

        /*
           Estamos no LIGHT MODE.

           Mostramos a LUA porque clicar nela
           levará para o DARK MODE.
        */

        themeIcon.setAttribute(
            "data-lucide",
            "moon"
        );

        themeToggleBtn.setAttribute(
            "aria-label",
            "Alternar para modo escuro"
        );

        themeToggleBtn.setAttribute(
            "title",
            "Alternar para modo escuro"
        );
    }


    /*
       Recria o SVG do Lucide.
    */

    if (
        typeof lucide !== "undefined"
    ) {

        lucide.createIcons();

    }

}


/*
   Aplica o tema.
*/

function applyTheme(theme) {

    if (theme === "dark") {

        root.setAttribute(
            "data-theme",
            "dark"
        );

    } else {

        root.setAttribute(
            "data-theme",
            "light"
        );

    }


    updateThemeIcon(theme);

}


/*
   Tema inicial.
*/

if (savedTheme === "dark") {

    applyTheme("dark");

} else if (savedTheme === "light") {

    applyTheme("light");

} else {

    const prefersDark =
        window.matchMedia(
            "(prefers-color-scheme: dark)"
        ).matches;


    if (prefersDark) {

        applyTheme("dark");

    } else {

        applyTheme("light");

    }

}


/*
   Clique no botão.
*/

themeToggleBtn.addEventListener(
    "click",
    () => {

        const currentTheme =
            root.getAttribute(
                "data-theme"
            );


        const newTheme =
            currentTheme === "dark"
                ? "light"
                : "dark";


        applyTheme(newTheme);


        localStorage.setItem(
            "theme",
            newTheme
        );

    }
);


/* =========================================================
   CATÁLOGO: fonte única dos cards, da tabela e da compra
   ========================================================= */
const std = { camera: "Dupla de 12 MP", extra: [0, 1000, 3000], storage: ["128 GB", "256 GB", "512 GB"] };
const pro = { camera: "Tripla de 12 MP + LiDAR", extra: [0, 1000, 3000, 5000], storage: ["128 GB", "256 GB", "512 GB", "1 TB"] };
const models = [
    { ...std, name: "iPhone 13 mini", price: 5699, img: "silver", screen: '5,4" Super Retina XDR', chip: "A15 Bionic", battery: "Até 17h" },
    { ...std, name: "iPhone 13", price: 6699, img: "grafite", screen: '6,1" Super Retina XDR', chip: "A15 Bionic", battery: "Até 19h" },
    { ...pro, name: "iPhone 13 Pro", price: 9499, img: "green", screen: '6,1" ProMotion 120 Hz', chip: "A15 Bionic (GPU de 5 núcleos)", battery: "Até 22h", current: true },
    { ...pro, name: "iPhone 13 Pro Max", price: 10499, img: "golden", screen: '6,7" ProMotion 120 Hz', chip: "A15 Bionic (GPU de 5 núcleos)", battery: "Até 28h" }
];
const money = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
const $ = (s) => document.querySelector(s);

$("#compare-grid").innerHTML = models.map((m, i) => `
    <article class="compare-card${m.current ? " is-current" : ""}">
        ${m.current ? '<span class="compare-badge">Este modelo</span>' : ""}
        <img src="img/iphone_${m.img}.webp" alt="${m.name}" loading="lazy">
        <h3>${m.name}</h3>
        <p class="compare-price">A partir de ${money(m.price)}</p>
        <ul><li>Tela ${m.screen}</li><li>Câmeras: ${m.camera}</li><li>${m.chip}</li></ul>
        <a href="#config" class="btn${m.current ? "" : " btn-outline"}" data-model="${i}">Comprar</a>
    </article>`).join("");

const rows = [["Tela", "screen"], ["Chip", "chip"], ["Câmeras", "camera"], ["Bateria", "battery"]];
const row = (title, get) => `<tr><th scope="row">${title}</th>${models.map((m) => `<td>${get(m)}</td>`).join("")}</tr>`;
$("#specs thead").innerHTML = `<tr><th scope="col">Especificação</th>${models.map((m) => `<th scope="col">${m.name}</th>`).join("")}</tr>`;
$("#specs tbody").innerHTML = rows.map(([t, k]) => row(t, (m) => m[k])).join("")
    + row("Armazenamento", (m) => `${m.storage[0]} – ${m.storage.at(-1)}`)
    + row("Preço a partir de", (m) => money(m.price));

/* =========================================================
   COMPRA E CARRINHO
   ========================================================= */
const selModel = $("#sel-model"), selColor = $("#sel-color"), selStorage = $("#sel-storage");
const priceNow = () => models[selModel.value].price + models[selModel.value].extra[selStorage.value];
const options = (list) => list.map((text, i) => new Option(text, i));

selModel.append(...options(models.map((m) => m.name)));
selColor.append(...Object.entries(colorNames).map(([id, name]) => new Option(name, id)));

function updatePrice() { $("#config-price").textContent = money(priceNow()); }
function updateModel() {
    selStorage.replaceChildren(...options(models[selModel.value].storage));
    updatePrice();
}
selModel.addEventListener("change", updateModel);
selStorage.addEventListener("change", updatePrice);
selColor.addEventListener("change", () => $(`#${selColor.value} button`).click());
$("#compare-grid").addEventListener("click", (e) => {
    const link = e.target.closest("[data-model]");
    if (!link) return;
    selModel.value = link.dataset.model;
    updateModel();
});
selModel.value = 2;
updateModel();

let cart = [];
try {
    const saved = JSON.parse(localStorage.getItem("cart"));
    if (Array.isArray(saved)) cart = saved;
} catch { /* carrinho começa vazio */ }

function renderCart() {
    $("#cart-list").innerHTML = cart.map((item, i) => `
        <li><span>${item.name}</span> <strong>${money(item.price)}</strong>
        <button type="button" data-remove="${i}" aria-label="Remover ${item.name}">Remover</button></li>`).join("");
    $("#cart-total").textContent = cart.length
        ? `Total: ${money(cart.reduce((sum, item) => sum + item.price, 0))}`
        : "Seu carrinho está vazio.";
    try { localStorage.setItem("cart", JSON.stringify(cart)); } catch { /* sem armazenamento */ }
}
$("#add-cart").addEventListener("click", () => {
    cart.push({
        name: `${models[selModel.value].name}, ${colorNames[selColor.value]}, ${models[selModel.value].storage[selStorage.value]}`,
        price: priceNow()
    });
    renderCart();
});
$("#cart-list").addEventListener("click", (e) => {
    const index = e.target.dataset.remove;
    if (index === undefined) return;
    cart.splice(index, 1);
    renderCart();
});
renderCart();
