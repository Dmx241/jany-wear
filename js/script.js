// =====================================================
// JANY'S WEAR
// SCRIPT PRINCIPAL
// =====================================================


// =====================================================
// MENU MOBILE
// =====================================================

function toggleMenu() {

    const menu =
        document.querySelector(".nav-links");


    if (menu) {

        menu.classList.toggle("active");

    }

}


// =====================================================
// FERMER LE MENU APRÈS UN CLIC
// =====================================================

document
    .querySelectorAll(".nav-links a")
    .forEach(link => {

        link.addEventListener(
            "click",
            () => {

                const menu =
                    document.querySelector(
                        ".nav-links"
                    );


                if (menu) {

                    menu.classList.remove(
                        "active"
                    );

                }

            }
        );

    });



// =====================================================
// ARMOIRE / GRAND DRESSING
// =====================================================

const wardrobeScene =
    document.getElementById(
        "wardrobeScene"
    );


const wardrobeButton =
    document.getElementById(
        "wardrobeButton"
    );


const wardrobeHero =
    document.getElementById(
        "wardrobeHero"
    );


if (
    wardrobeScene &&
    wardrobeButton &&
    wardrobeHero
) {


    wardrobeButton.addEventListener(
        "click",
        () => {


            // Empêche plusieurs clics

            if (
                wardrobeScene.classList.contains(
                    "opened"
                )
            ) {

                return;

            }


            // Ouvre les deux portes

            wardrobeScene.classList.add(
                "opened"
            );


            // Change le texte du bouton

            const buttonText =
                wardrobeButton.querySelector(
                    ".wardrobe-button-text"
                );


            if (buttonText) {

                buttonText.textContent =
                    "Découverte de la collection...";

            }


            // Animation de sortie

            setTimeout(
                () => {

                    wardrobeHero.classList.add(
                        "going-catalogue"
                    );

                },
                900
            );


            // Redirection vers la boutique

            setTimeout(
                () => {

                    window.location.href =
                        "catalogue.html";

                },
                1600
            );

        }
    );

}



// =====================================================
// ID DU PRODUIT
// =====================================================

const params =
    new URLSearchParams(
        window.location.search
    );


const productId =
    params.get("id");



// =====================================================
// PAGE PRODUIT
// =====================================================

const productName =
    document.getElementById(
        "productName"
    );


if (
    productId &&
    productName
) {


    async function chargerProduit() {


        const productPrice =
            document.getElementById(
                "productPrice"
            );


        const productImage =
            document.getElementById(
                "productImage"
            );


        const description =
            document.querySelector(
                ".product-description"
            );


        const sizesContainer =
            document.querySelector(
                ".sizes"
            );


        const colorSelect =
            document.getElementById(
                "color"
            );


        productName.textContent =
            "Chargement...";


        const produit =
            await getProduit(
                productId
            );


        if (!produit) {

            productName.textContent =
                "Produit introuvable";


            if (description) {

                description.textContent =
                    "Cet article n'existe plus ou n'est pas disponible.";

            }


            return;

        }



        // =================================================
        // NOM
        // =================================================

        productName.textContent =
            produit.nom;



        // =================================================
        // PRIX
        // =================================================

        if (productPrice) {

            productPrice.textContent =
                Number(produit.prix)
                    .toLocaleString("fr-FR")
                + " FCFA";

        }



        // =================================================
        // IMAGE
        // =================================================

        if (productImage) {

            productImage.src =
                produit.image_url || "";

            productImage.alt =
                produit.nom;

        }



        // =================================================
        // DESCRIPTION
        // =================================================

        if (description) {

            description.textContent =
                produit.description || "";

        }



        // =================================================
        // TAILLES
        // =================================================

        if (sizesContainer) {

            sizesContainer.innerHTML =
                "";


            const tailles =
                Array.isArray(
                    produit.tailles
                )
                    ? produit.tailles
                    : [];


            tailles.forEach(
                taille => {


                    const button =
                        document.createElement(
                            "button"
                        );


                    button.type =
                        "button";


                    button.className =
                        "size";


                    button.textContent =
                        taille;


                    sizesContainer.appendChild(
                        button
                    );


                    button.addEventListener(
                        "click",
                        () => {


                            document
                                .querySelectorAll(
                                    ".size"
                                )
                                .forEach(
                                    btn => {

                                        btn.classList
                                            .remove(
                                                "selected"
                                            );

                                    }
                                );


                            button.classList.add(
                                "selected"
                            );

                        }
                    );

                }
            );

        }



        // =================================================
        // COULEURS
        // =================================================

        if (colorSelect) {

            colorSelect.innerHTML =
                "";


            const couleurs =
                Array.isArray(
                    produit.couleurs
                )
                    ? produit.couleurs
                    : [];


            couleurs.forEach(
                couleur => {


                    const option =
                        document.createElement(
                            "option"
                        );


                    option.value =
                        couleur;


                    option.textContent =
                        couleur;


                    colorSelect.appendChild(
                        option
                    );

                }
            );

        }

    }


    chargerProduit();

}



// =====================================================
// CATALOGUE
// =====================================================

const productGrid =
    document.getElementById(
        "productGrid"
    );


if (productGrid) {


    let produitsCatalogue = [];



    // =================================================
    // AFFICHER PRODUITS
    // =================================================

    function afficherProduits(
        categorie = "all"
    ) {


        productGrid.innerHTML =
            "";


        const produitsFiltres =
            produitsCatalogue.filter(
                produit => {


                    if (
                        categorie === "all"
                    ) {

                        return true;

                    }


                    return (
                        produit.categorie ===
                        categorie
                    );

                }
            );



        // =================================================
        // AUCUN PRODUIT
        // =================================================

        if (
            produitsFiltres.length === 0
        ) {

            productGrid.innerHTML = `

                <div class="empty-products">

                    <div class="empty-icon">
                        ♡
                    </div>

                    <h3>
                        Aucun article disponible
                    </h3>

                    <p>
                        Aucun produit ne correspond
                        à cette catégorie.
                    </p>

                </div>

            `;

            return;

        }



        // =================================================
        // PRODUITS
        // =================================================

        produitsFiltres.forEach(
            produit => {


                const article =
                    document.createElement(
                        "article"
                    );


                article.className =
                    "product-card catalogue-product";


                const prix =
                    Number(produit.prix)
                        .toLocaleString(
                            "fr-FR"
                        );


                article.innerHTML = `

                    <div class="product-image">

                        <img
                            src="${produit.image_url || ""}"
                            alt="${produit.nom}"
                            loading="lazy"
                        >

                    </div>


                    <div class="product-info">

                        <h3>
                            ${produit.nom}
                        </h3>


                        <p class="price">
                            ${prix} FCFA
                        </p>


                        <a
                            href="produit.html?id=${produit.id}"
                            class="product-btn"
                        >
                            Voir le produit →
                        </a>

                    </div>

                `;


                productGrid.appendChild(
                    article
                );

            }
        );

    }



    // =================================================
    // CHARGER CATALOGUE
    // =================================================

    async function chargerCatalogue() {


        productGrid.innerHTML = `

            <div class="catalogue-loading">

                <div class="loading-spinner"></div>

                <p>
                    Chargement de la collection...
                </p>

            </div>

        `;


        produitsCatalogue =
            await getProduits();


        afficherProduits();

    }



    // =================================================
    // FILTRES
    // =================================================

    const filters =
        document.querySelectorAll(
            ".filter"
        );


    filters.forEach(
        filter => {

            filter.addEventListener(
                "click",
                () => {


                    filters.forEach(
                        button => {

                            button.classList
                                .remove(
                                    "active"
                                );

                        }
                    );


                    filter.classList.add(
                        "active"
                    );


                    afficherProduits(
                        filter.dataset.category
                    );

                }
            );

        }
    );


    chargerCatalogue();

}



// =====================================================
// PRODUITS VEDETTES — ACCUEIL
// =====================================================

const featuredProducts =
    document.getElementById(
        "featuredProducts"
    );


if (featuredProducts) {


    async function chargerProduitsVedettes() {


        featuredProducts.innerHTML = `

            <div class="featured-loading">

                <div class="loading-spinner"></div>

                <p>
                    Chargement de la collection...
                </p>

            </div>

        `;


        const produits =
            await getProduits();



        // =================================================
        // AUCUN PRODUIT
        // =================================================

        if (!produits.length) {

            featuredProducts.innerHTML = `

                <div class="empty-products">

                    <div class="empty-icon">
                        ♡
                    </div>

                    <h3>
                        La collection arrive bientôt
                    </h3>

                    <p>
                        Découvrez prochainement
                        nos nouvelles pièces.
                    </p>

                </div>

            `;

            return;

        }



        // =================================================
        // 3 PRODUITS LES PLUS RÉCENTS
        // =================================================

        const produitsVedettes =
            produits.slice(
                0,
                3
            );


        featuredProducts.innerHTML =
            "";



        produitsVedettes.forEach(
            produit => {


                const article =
                    document.createElement(
                        "article"
                    );


                article.className =
                    "product-card";


                const prix =
                    Number(produit.prix)
                        .toLocaleString(
                            "fr-FR"
                        );


                article.innerHTML = `

                    <div class="product-image">

                        <img
                            src="${produit.image_url || ""}"
                            alt="${produit.nom}"
                            loading="lazy"
                        >

                    </div>


                    <div class="product-info">

                        <h3>
                            ${produit.nom}
                        </h3>


                        <p class="price">
                            ${prix} FCFA
                        </p>


                        <a
                            href="produit.html?id=${produit.id}"
                            class="product-btn"
                        >
                            Voir le produit →
                        </a>

                    </div>

                `;


                featuredProducts.appendChild(
                    article
                );

            }
        );

    }


    chargerProduitsVedettes();

}



// =====================================================
// COMMANDE WHATSAPP
// =====================================================

async function orderWhatsApp() {


    if (!productId) {

        alert(
            "Impossible de trouver ce produit."
        );

        return;

    }


    const produit =
        await getProduit(
            productId
        );


    if (!produit) {

        alert(
            "Produit introuvable."
        );

        return;

    }



    // =================================================
    // TAILLE
    // =================================================

    const selectedSize =
        document.querySelector(
            ".size.selected"
        );


    if (!selectedSize) {

        alert(
            "Veuillez sélectionner une taille."
        );

        return;

    }


    const taille =
        selectedSize.textContent;



    // =================================================
    // COULEUR
    // =================================================

    const colorElement =
        document.getElementById(
            "color"
        );


    const color =
        colorElement
            ? colorElement.value
            : "Non précisée";



    // =================================================
    // QUANTITÉ
    // =================================================

    const quantityElement =
        document.getElementById(
            "quantity"
        );


    const quantity =
        quantityElement
            ? quantityElement.value
            : 1;



    // =================================================
    // PRIX
    // =================================================

    const prix =
        Number(produit.prix)
            .toLocaleString(
                "fr-FR"
            );



    // =================================================
    // MESSAGE WHATSAPP
    // =================================================

    const message =

        `Bonjour JANY'S WEAR 👋🏽\n\n` +

        `Je souhaite commander :\n\n` +

        `Article : ${produit.nom}\n` +

        `Prix : ${prix} FCFA\n` +

        `Taille : ${taille}\n` +

        `Couleur : ${color}\n` +

        `Quantité : ${quantity}`;



    // =================================================
    // NUMÉRO WHATSAPP
    // =================================================

    const phone =
        "24174606670";



    const whatsappURL =
        `https://wa.me/${phone}?text=` +
        encodeURIComponent(
            message
        );



    window.open(
        whatsappURL,
        "_blank"
    );

}