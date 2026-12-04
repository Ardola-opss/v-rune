/*-----------Home Slide-show--------------- */
document.addEventListener("DOMContentLoaded", function () {
    const heroFotot = [
        "Images/Vérune Pink Sugar Lip Collection.png",
        "Images/ModelStart.jpg",
        "Images/Kits/ChoklateKitStart.jpg",
        "Images/FavLipDuoStart.jpg"
    ];

    const heroTitujt = [
        "Defined by You.",
        "Effortless Eyes.",
        "Radiant Face.",
        "Curated Kits."
    ];

    let indexFoto = 0;
    const heroImg = document.getElementById("hero-slide");
    const heroTitle = document.querySelector(".header-title");
    const nextBtn = document.getElementById("next-slide-btn");

    function ndrroHeroSlide() {
        indexFoto++;

        if (indexFoto >= heroFotot.length) {
            indexFoto = 0;
        }

        heroImg.setAttribute("src", heroFotot[indexFoto]);
        if (heroTitle) {
            heroTitle.textContent = heroTitujt[indexFoto];
        }
        setTimeout(ndrroHeroSlide, 3000);
    }
    setTimeout(ndrroHeroSlide, 3000);

    if (nextBtn) {
        nextBtn.addEventListener("click", function () {
            indexFoto++;
            if (indexFoto >= heroFotot.length) {
                indexFoto = 0;
            }
            heroImg.src = heroFotot[indexFoto];
            if (heroTitle) {
                heroTitle.textContent = heroTitujt[indexFoto];
            }
        });
    }
});
/*----------------------Collection------------------------ */
document.addEventListener("DOMContentLoaded", function () {
    const fototKoleksionit = document.querySelectorAll(".foto-kutia img");

    for (let i = 0; i < fototKoleksionit.length; i++) {
        fototKoleksionit[i].style.transition = "transform 0.35s ease";

        fototKoleksionit[i].addEventListener("mouseover", function () {
            fototKoleksionit[i].style.transform = "scale(0.92)";
        });

        fototKoleksionit[i].addEventListener("mouseout", function () {
            fototKoleksionit[i].style.transform = "scale(1)";
        });
    }
});



/*------------------------------Produktet------------------------ */


let produktet = [

    {
        id: 1,
        emri: "Doll House Gloss",
        cmimi: "$22",
        pershkrimi: "Rosy Medium Pink · Gold Shimmer",
        fotografia: "Images/Lips/Lipgloss/DollhouseGloss.png.jpg",
    },

    {
        id: 2,
        emri: "Cotton Candy",
        cmimi: "$20",
        pershkrimi: "Pastel Bubblegum Pink · High Shine",
        fotografia: "Images/Lips/Lipgloss/CottonCandyLipgloss.png.jpg",
    },

    {
        id: 3,
        emri: "Harsh Pink",
        cmimi: "$20",
        pershkrimi: "Muted Mauve Pink · Soft Sheen",
        fotografia: "Images/Lips/Lipgloss/HarshPink.png.jpg"
    },

    {
        id: 4,
        emri: "Clear Lipgloss",
        cmimi: "$14",
        pershkrimi: "Crystal Clear · Glass Shine",
        fotografia: "Images/Lips/Lipgloss/ClearLipgloss.png.jpg"
    },

    {
        id: 5,
        emri: "Berry Crush",
        cmimi: "$22",
        pershkrimi: "Deep Berry · Fine Shimmer",
        fotografia: "Images/Lips/Lipgloss/BerryCrushLipgloss.png.jpg"
    },

    {
        id: 6,
        emri: "Peach Frizz",
        cmimi: "$20",
        pershkrimi: "Warm Coral Peach · Subtle Shimmer",
        fotografia: "Images/Lips/Lipgloss/PeachFrizz.png.jpg"
    },

    {
        id: 7,
        emri: "Soft Pink",
        cmimi: "$20",
        pershkrimi: "Sheer Delicate Pink · Pearl Glow",
        fotografia: "Images/Lips/Lipgloss/SoftPinkLipgloss.png.jpg"
    },

    {
        id: 8,
        emri: "Velvet Ribbon",
        cmimi: "$20",
        pershkrimi: "Rich Crimson Red · High Shine",
        fotografia: "Images/Lips/Lipgloss/VelvetRibbonLipgloss.png.jpg"
    },

    {
        id: 9,
        emri: "Peachy Nude",
        cmimi: "$35",
        pershkrimi: "Warm Peach Nude · Smooth Matte",
        fotografia: "Images/Lips/Lipstick/PeachyNude.jpg"
    },

    {
        id: 40,
        emri: "Brown Gel",
        cmimi: "$18",
        pershkrimi: "Rich Brown · Tinted Hold",
        fotografia: "Images/Eyes/Brows/borwnGel.jpg"
    },

    {
        id: 41,
        emri: "Klassik Gel",
        cmimi: "$18",
        pershkrimi: "Clear Flexible · Natural Lift",
        fotografia: "Images/Eyes/Brows/KlassikGel.jpg"
    },

    {
        id: 42,
        emri: "Ash Blonde",
        cmimi: "$18",
        pershkrimi: "Cool Ash Blonde · Precision Brow",
        fotografia: "Images/Eyes/Brows/Ash Blonde.jpg"
    },

    {
        id: 43,
        emri: "Deep Espresso",
        cmimi: "$18",
        pershkrimi: "Deep Espresso · Defined Brow",
        fotografia: "Images/Eyes/Brows/Deep Espresso.jpg"
    },

    {
        id: 44,
        emri: "Mushroom Brown",
        cmimi: "$18",
        pershkrimi: "Soft Taupe Brown · Matte Finish",
        fotografia: "Images/Eyes/Brows/Mushroom Brown.jpg"
    },

    {
        id: 45,
        emri: "Smoked Charcoal",
        cmimi: "$18",
        pershkrimi: "Soft Charcoal · Long-Wear",
        fotografia: "Images/Eyes/Brows/Smoked Charcoal.jpg"
    },

    {
        id: 46,
        emri: "Warm Chestnut",
        cmimi: "$18",
        pershkrimi: "Warm Chestnut · Creamy Matte",
        fotografia: "Images/Eyes/Brows/WarmChestnut.jpg"
    },

    {
        id: 47,
        emri: "Shadow Curl Mascara",
        cmimi: "$22",
        pershkrimi: "Deep Black · Curl & Define",
        fotografia: "Images/Eyes/Mascara/Shadow Curl Mascara.jpg"
    },

    {
        id: 48,
        emri: "Velvet Lift Mascara",
        cmimi: "$22",
        pershkrimi: "Rich Black · Lift & Volume",
        fotografia: "Images/Eyes/Mascara/Velvet Lift Mascara.jpg"
    },

    {
        id: 49,
        emri: "Dollface Lashes",
        cmimi: "$16",
        pershkrimi: "Wispy Flare · Lightweight Band",
        fotografia: "Images/Eyes/Dollface Lashes.jpg"
    },

    {
        id: 50,
        emri: "Flawless Eye Liner",
        cmimi: "$20",
        pershkrimi: "Jet Black · Fine Tip",
        fotografia: "Images/Eyes/Eyeliner/Flawless Eye Liner.jpg"
    },

    {
        id: 51,
        emri: "Black Eye Pencil",
        cmimi: "$16",
        pershkrimi: "Obsidian Black · Creamy Glide",
        fotografia: "Images/Eyes/Eyeshadow/Black Eye Pencil.jpg"
    },

    {
        id: 52,
        emri: "Blue Eye Pencil",
        cmimi: "$16",
        pershkrimi: "Midnight Navy · Smooth Pigment",
        fotografia: "Images/Eyes/Eyeshadow/Blue Eye Pencil.jpg"
    },

    {
        id: 53,
        emri: "Brown Eye Pencil",
        cmimi: "$16",
        pershkrimi: "Espresso Brown · Soft Matte",
        fotografia: "Images/Eyes/Eyeshadow/Brown Eye Pencil.jpg"
    },

    {
        id: 54,
        emri: "Green Eye Pencil",
        cmimi: "$16",
        pershkrimi: "Forest Green · Rich Color",
        fotografia: "Images/Eyes/Eyeshadow/Green Eye Pencil.jpg"
    },

    {
        id: 55,
        emri: "White Eye Pencil",
        cmimi: "$16",
        pershkrimi: "Pure White · Waterline Brightener",
        fotografia: "Images/Eyes/Eyeshadow/White Eye Pencil.jpg"
    },

    {
        id: 56,
        emri: "Shades Dark",
        cmimi: "$34",
        pershkrimi: "Deep Smokey Tones · Matte & Shimmer",
        fotografia: "Images/Eyes/Eyeshadow/ShadesDark.jpg"
    },

    {
        id: 57,
        emri: "Shades Nude",
        cmimi: "$34",
        pershkrimi: "Warm Nude Neutrals · Blendable",
        fotografia: "Images/Eyes/Eyeshadow/ShadesNude.png"
    },

    {
        id: 58,
        emri: "Shades Pink",
        cmimi: "$34",
        pershkrimi: "Soft Rose & Berry · Satin & Shimmer",
        fotografia: "Images/Eyes/Eyeshadow/ShadesPink.jpg"
    },

    {
        id: 59,
        emri: "Shades Silver",
        cmimi: "$34",
        pershkrimi: "Cool Silver & Slate · Metallic Glow",
        fotografia: "Images/Eyes/Eyeshadow/ShadesSilver.jpg"
    },

    // Lips 
    {
        id: 1,
        emri: "Doll House Gloss",
        cmimi: "$22",
        pershkrimi: "Rosy Medium Pink · Gold Shimmer",
        fotografia: "Images/Lips/Lipgloss/DollhouseGloss.png.jpg"
    },

    {
        id: 2,
        emri: "Cotton Candy",
        cmimi: "$20",
        pershkrimi: "Pastel Bubblegum Pink · High Shine",
        fotografia: "Images/Lips/Lipgloss/CottonCandyLipgloss.png.jpg"
    },
    {
        id: 3,
        emri: "Harsh Pink",
        cmimi: "$20",
        pershkrimi: "Muted Mauve Pink · Soft Sheen",
        fotografia: "Images/Lips/Lipgloss/HarshPink.png.jpg"
    },
    {
        id: 4,
        emri: "Clear Lipgloss",
        cmimi: "$14",
        pershkrimi: "Crystal Clear · Glass Shine",
        fotografia: "Images/Lips/Lipgloss/ClearLipgloss.png.jpg"
    },
    {
        id: 5,
        emri: "Berry Crush",
        cmimi: "$22",
        pershkrimi: "Deep Berry · Fine Shimmer",
        fotografia: "Images/Lips/Lipgloss/BerryCrushLipgloss.png.jpg"
    },

    {
        id: 6,
        emri: "Peach Frizz",
        cmimi: "$20",
        pershkrimi: "Warm Coral Peach · Subtle Shimmer",
        fotografia: "Images/Lips/Lipgloss/PeachFrizz.png.jpg"
    },

    {
        id: 7,
        emri: "Soft Pink",
        cmimi: "$20",
        pershkrimi: "Sheer Delicate Pink · Pearl Glow",
        fotografia: "Images/Lips/Lipgloss/SoftPinkLipgloss.png.jpg"
    },

    {
        id: 8,
        emri: "Velvet Ribbon",
        cmimi: "$20",
        pershkrimi: "Rich Crimson Red · High Shine",
        fotografia: "Images/Lips/Lipgloss/VelvetRibbonLipgloss.png.jpg"
    },
    {
        id: 9,
        emri: "Peachy Nude",
        cmimi: "$35",
        pershkrimi: "Warm Peach Nude · Smooth Matte",
        fotografia: "Images/Lips/Lipstick/PeachyNude.jpg"
    },

];



if (document.getElementById("product-name") != null) {

    let parametrat = new URLSearchParams(window.location.search);

    let idProduktit = Number(parametrat.get("id"));

    let produktiZgjedhur;

    for (let i = 0; i < produktet.length; i++) {

        if (produktet[i].id == idProduktit) {
            produktiZgjedhur = produktet[i];
        }

    }

    if (produktiZgjedhur != undefined) {

        document.getElementById("product-name").innerText = produktiZgjedhur.emri;

        document.getElementById("product-price").innerText = produktiZgjedhur.cmimi;

        document.getElementById("product-description").innerText = produktiZgjedhur.pershkrimi;

        document.getElementById("product-image").src = produktiZgjedhur.fotografia;


    }

}

document.addEventListener("DOMContentLoaded", function () {
    const footerHTML = `
    <footer class="footer">
        <div class="footer-container">
            <div class="footer-left">
                <div class="footer-brand">
                    <h2>VÉRUNE</h2>
                    <p class="footer-slogan">BEAUTY · ELEGANCE · CONFIDENCE</p>
                    <p class="footer-description">
                        Discover a world of effortless beauty.
                        Luxurious textures and everyday essentials
                        designed to make you feel your best.
                    </p>
                    <div class="social-links">
                        <a href="Instagram.html">
                            <img src="Images/instagram (2).png" alt="Instagram">
                        </a>
                        <a href="TikTok.html">
                            <img src="Images/tik-tok.png" alt="TikTok">
                        </a>
                        <a href="Facebook.html">
                            <img src="Images/facebook.png" alt="Facebook">
                        </a>
                    </div>
                </div>

                <div class="customer-care">
                    <h3>CUSTOMER CARE</h3>
                    <a href="contact.html">Contact Us</a>
                    <a href="#">Shipping & Returns</a>
                    <a href="#">Track Your Order</a>
                    <a href="#">FAQ</a>
                    <a href="#">Store Locator</a>
                </div>
            </div>

            <div class="footer-right">
                <div class="footer-shop">
                    <h3>SHOP</h3>
                    <a href="best-sellers.html">Best Sellers</a>
                    <a href="kits.html">Kits & Sets</a>
                    <a href="eyes.html">Eyes</a>
                    <a href="Lipgloss.html">Lips</a>
                    <a href="face.html">Face</a>
                </div>

                <div class="newsletter">
                    <h3>JOIN THE CLUB</h3>
                    <p>
                        Subscribe to receive updates, access to
                        exclusive deals, and 10% off your first order.
                    </p>
                    <input type="email" placeholder="Enter your email address">
                    <button type="button">SUBSCRIBE</button>
                </div>
            </div>
        </div>

        <div class="footer-bottom">
            <p>© 2026 VÉRUNE Beauty. All rights reserved.</p>
            <div class="footer-policies">
                <a href="#">Privacy Policy</a>
                <a href="#">Terms of Service</a>
                <a href="#">Cookie Policy</a>
            </div>
        </div>
    </footer>
    `;

    if (!document.querySelector("footer.footer")) {
        document.body.insertAdjacentHTML("beforeend", footerHTML);
    }
});

