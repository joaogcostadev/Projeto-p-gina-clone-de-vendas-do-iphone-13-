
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

    green: "img/iphone.green.png",

    silver: "img/iphone.silver.png",

    golden: "img/iphone.golden.png",

    grafite: "img/iphone.grafite.png",

    blue: "img/iphone.blue.png"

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

