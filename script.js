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
   //------------------------------Lipgoss-----------------------------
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
     
    //-------------------------------Lipstick-------------------------------------//
    {
        id: 9,
        emri: "Peachy Nude",
        cmimi: "$35",
        pershkrimi: "Warm Peach Nude · Smooth Matte",
        fotografia: "Images/Lips/Lipstick/PeachyNude.jpg"
    },
    {
        id:10,
        emri: "Cherry Red",
        cmimi: "$38",
        pershkrimi: "Deep Cherry Red · Rich Matte",
        fotografia: "Images/Lips/Lipstick/CherryRed.jpg"
    },
    {
        id:11,
        emri: "Brown Nude",
        cmimi: "$38",
        pershkrimi: "Rich Cocoa Nude · Velvety Matte",
        fotografia: "Images/Lips/Lipstick/BrownNude.jpg"
    },
    {
        id:12,
        emri: "Broadway Baby",
        cmimi: "$35",
        pershkrimi: "Warm Brick Red · Smooth Matte",
        fotografia: "Images/Lips/Lipstick/BroadwayBaby.jpg"
    },
    {
        id:13,
        emri: "Dusty Rose",
        cmimi: "$35",
        pershkrimi: "Soft Muted Rose · Smooth Matte",
        fotografia: "Images/Lips/Lipstick/DustyRose.jpg"
    },
    {
        id:14,
        emri: "Klassik Red",
        cmimi: "$38",
        pershkrimi: "True Classic Red · Rich Matte ",
        fotografia: "Images/Lips/Lipstick/KlassikRed.jpg"
    },
    {
        id:15,
        emri: "Soft Terracotta Nude",
        cmimi: "$35",
        pershkrimi: "Warm Terracotta Nude · Smooth Matte",
        fotografia: "Images/Lips/Lipstick/SoftTerracottaNude.jpg"
    },
    {
        id:16,
        emri: "Soft Pink",
        cmimi: "$35",
        pershkrimi: "Delicate Rose Pink · Velvety Matte",
        fotografia: "Images/Lips/Lipstick/SoftPink.jpg"
    },
    //----------------------------------Lipbalm----------------------------//
    {
        id:17,
        emri: "Pink Sugar",
        cmimi: "$20",
        pershkrimi: "Sweet Rose Pink · Shimmer Balm",
        fotografia: "Images/Lips/Lipbalm/Pink Sugar.jpg"
    },
    {
        id:18,
        emri: "Peach Bliss",
        cmimi: "$18",
        pershkrimi: "Warm Apricot Peach · Shimmer Balm",
        fotografia: "Images/Lips/Lipbalm/Peach Bliss.jpg"
    },
    {
        id:19,
        emri: "Clear",
        cmimi: "$18",
        pershkrimi: "Crystal Clear · Dewy Shine",
        fotografia: "Images/Lips/Lipbalm/Clear.jpg"
    },
    {
        id:20,
        emri: "Cocoa Kiss",
        cmimi: "$20",
        pershkrimi: "Warm Cocoa Brown · Shimmer Balm",
        fotografia: "Images/Lips/Lipbalm/Cocoa Kiss.jpg"
    },
    {
        id:21,
        emri: "Soft Berry",
        cmimi: "$25",
        pershkrimi: "Pastel Lilac Berry · Shimmer Balm",
        fotografia: "Images/Lips/Lipbalm/Raspberry Crush.jpg"
    },
    //---------------------------------Lipliner-----------------------------------//
    {
        id: 22,
        emri: "Bare Nude",
        cmimi: "$18",
        pershkrimi: "Soft Nude Pink · Smooth Matte",
        fotografia: "Images/Lips/Lipliner/Barenude.png"
    },
    {
        id: 23,
        emri: "Classic Crimson",
        cmimi: "$23",
        pershkrimi: "True Classic Red · Rich Matte",
        fotografia: "Images/Lips/Lipliner/ClassicCrimson.png"
    },
    {
        id: 24,
        emri: "Deep Chocolate",
        cmimi: "$25",
        pershkrimi: "Dark Cocoa Brown · Velvety Matte",
        fotografia: "Images/Lips/Lipliner/DeepChocolate.png"
    },
    {
        id: 25,
        emri: "Muted Rosewood",
        cmimi: "$23",
        pershkrimi: "Soft Dusty Rose · Smooth Matte",
        fotografia: "Images/Lips/Lipliner/MutedRosewood.png"
    },
    {
        id: 26,
        emri: "Pink Shell",
        cmimi: "$20",
        pershkrimi: "Rosy Mauve Pink · Cream Matte",
        fotografia: "Images/Lips/Lipliner/PinkShell.png"
    },
    {
        id: 27,
        emri: "Plum Berry",
        cmimi: "$23",
        pershkrimi: "Deep Berry Plum · Rich Matte ",
        fotografia: "Images/Lips/Lipliner/PlumBerry.png"
    },
    {
        id: 28,
        emri: "Soft Chestnut",
        cmimi: "$23",
        pershkrimi: "Warm Chestnut Brown · Smooth Matte  ",
        fotografia: "Images/Lips/Lipliner/SoftChestnut.png"
    },
     {
        id: 29,
        emri: "Warm Cinnamon",
        cmimi: "$20",
        pershkrimi: "Spiced Terracotta Brown · Cream Matte ",
        fotografia: "Images/Lips/Lipliner/WarmCinnamon.png"
    },
    //----------------------------------Brows-------------------------------------//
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
        //----------------------------------Mascar-------------------------------------//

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
    //----------------------------------Lashes-------------------------------------//

    {
        id: 49,
        emri: "Dollface Lashes",
        cmimi: "$16",
        pershkrimi: "Wispy Flare · Lightweight Band",
        fotografia: "Images/Eyes/Dollface Lashes.jpg"
    },
        //----------------------------------Eyeliner-------------------------------------//

    {
        id: 50,
        emri: "Flawless Eye Liner",
        cmimi: "$20",
        pershkrimi: "Jet Black · Fine Tip",
        fotografia: "Images/Eyes/Eyeliner/Flawless Eye Liner.jpg"
    },
    //----------------------------------Eyeshadow-------------------------------------//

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

    //----------------------------------Blush-------------------------------------//
    {
        id: 60,
        emri: "Baby Pink",
        cmimi: "$24",
        pershkrimi: "Soft Pastel Pink · Smooth Flush",
        fotografia: "Images/Face/Blush/BabyPink.png.jpg"
    },
    {
        id: 61,
        emri: "Bright Fuchsia",
        cmimi: "$24",
        pershkrimi: "Vibrant Rose Pink · Buildable Glow",
        fotografia: "Images/Face/Blush/BrightFuchsia.png.jpg"
    },
    {
        id: 62,
        emri: "Deep Berry",
        cmimi: "$24",
        pershkrimi: "Rich Berry Plum · Velvety Finish",
        fotografia: "Images/Face/Blush/DeepBerry.png.jpg"
    },
    {
        id: 63,
        emri: "Glowy Confident Pink",
        cmimi: "$24",
        pershkrimi: "Luminous Pink · Dewy Radiance",
        fotografia: "Images/Face/Blush/GlowyConfidentpink.png.jpg"
    },
    {
        id: 64,
        emri: "Glowy Rogue Paris",
        cmimi: "$24",
        pershkrimi: "Crimson Rose · Radiant Sheen",
        fotografia: "Images/Face/Blush/GlowyRogueParis.png.jpg"
    },
    {
        id: 65,
        emri: "Glowy True Rose",
        cmimi: "$24",
        pershkrimi: "Classic Rose · Luminous Tint",
        fotografia: "Images/Face/Blush/GlowyTrueRose.png.jpg"
    },
    {
        id: 66,
        emri: "Glowy Warm Peach",
        cmimi: "$24",
        pershkrimi: "Warm Peach · Golden Glow",
        fotografia: "Images/Face/Blush/GlowywarmPeach.png.jpg"
    },
    {
        id: 67,
        emri: "Peachy Coral",
        cmimi: "$24",
        pershkrimi: "Fresh Coral Peach · Soft Matte",
        fotografia: "Images/Face/Blush/PeachyCoral.png.jpg"
    },
    {
        id: 68,
        emri: "Pink Glitter",
        cmimi: "$24",
        pershkrimi: "Sparkling Pink · Shimmer Finish",
        fotografia: "Images/Face/Blush/PinkGlitter.png.jpg"
    },
    {
        id: 69,
        emri: "Rosy Pink Glow",
        cmimi: "$24",
        pershkrimi: "Rosy Pink · Dewy Finish",
        fotografia: "Images/Face/Blush/RosypinkGlow.png.jpg"
    },
    {
        id: 70,
        emri: "Terracotta Rose",
        cmimi: "$24",
        pershkrimi: "Warm Terracotta · Sunlit Flush",
        fotografia: "Images/Face/Blush/TerracottaRose.png.jpg"
    },
    //----------------------------------Foundation-------------------------------------//
    {
        id: 71,
        emri: "Golden Sand",
        cmimi: "$32",
        pershkrimi: "Warm Golden Undertone · Satin Finish",
        fotografia: "Images/Face/Foundation/GoldenSand.jpg"
    },
    {
        id: 72,
        emri: "Porcelain Ivory",
        cmimi: "$32",
        pershkrimi: "Fair Neutral Ivory · Natural Matte",
        fotografia: "Images/Face/Foundation/PorcelainIvory.jpg"
    },
    {
        id: 73,
        emri: "Soft Bisque",
        cmimi: "$32",
        pershkrimi: "Light Warm Bisque · Smooth Coverage",
        fotografia: "Images/Face/Foundation/SoftBisque.jpg"
    },
    {
        id: 74,
        emri: "Toned Beige",
        cmimi: "$32",
        pershkrimi: "Medium Beige · Breathable Wear",
        fotografia: "Images/Face/Foundation/TonedBeige.jpg"
    },
    {
        id: 75,
        emri: "Warm Alabaster",
        cmimi: "$32",
        pershkrimi: "Fair Warm Alabaster · Radiant Finish",
        fotografia: "Images/Face/Foundation/WarmAlabaster.jpg"
    },
    {
        id: 76,
        emri: "Warm Caramel",
        cmimi: "$32",
        pershkrimi: "Rich Caramel · Velvety Glow",
        fotografia: "Images/Face/Foundation/WarmCaramel.jpg"
    },
    //----------------------------------Conceler-------------------------------------//
    {
        id: 77,
        emri: "Big Buff",
        cmimi: "$26",
        pershkrimi: "Warm Buff · Crease-Resistant Glow",
        fotografia: "Images/Face/Conceler/BigBuff.jpg"
    },
    {
        id: 78,
        emri: "Honey",
        cmimi: "$26",
        pershkrimi: "Golden Honey · Buildable Coverage",
        fotografia: "Images/Face/Conceler/Honey.jpg"
    },
    {
        id: 79,
        emri: "Light Beige",
        cmimi: "$26",
        pershkrimi: "Fair Neutral Beige · Brightening Finish",
        fotografia: "Images/Face/Conceler/LightBeige.jpg"
    },
    {
        id: 80,
        emri: "Medium Sand",
        cmimi: "$26",
        pershkrimi: "Warm Medium Sand · Natural Blend",
        fotografia: "Images/Face/Conceler/MediumSand.jpg"
    },
    {
        id: 81,
        emri: "Tan Caramel",
        cmimi: "$26",
        pershkrimi: "Deep Tan Caramel · Smooth Matte",
        fotografia: "Images/Face/Conceler/TanCaramel.jpg"
    },
    {
        id: 82,
        emri: "Vanila Drop",
        cmimi: "$26",
        pershkrimi: "Soft Ivory Vanilla · Under-Eye Lift",
        fotografia: "Images/Face/Conceler/VanilaDrop.jpg"
    },
    {
        id: 83,
        emri: "Vanilla",
        cmimi: "$26",
        pershkrimi: "Creamy Vanilla · Radiant Coverage",
        fotografia: "Images/Face/Conceler/Vanilla.png"
    },
    //----------------------------------Powder-------------------------------------//
    {
        id: 84,
        emri: "Banana Bread",
        cmimi: "$28",
        pershkrimi: "Warm Golden Banana · Brightening Blur",
        fotografia: "Images/Face/Poweder/BananaBread.jpg"
    },
    {
        id: 85,
        emri: "Cherry Blossom Cake",
        cmimi: "$28",
        pershkrimi: "Soft Rosy Pink · Under-Eye Brightener",
        fotografia: "Images/Face/Poweder/CherryBlossomCake.png"
    },
    {
        id: 86,
        emri: "Cinnamon Bun",
        cmimi: "$28",
        pershkrimi: "Rich Warm Cinnamon · Velvety Set",
        fotografia: "Images/Face/Poweder/CinnamonBun.jpg"
    },
    {
        id: 87,
        emri: "Kunafa",
        cmimi: "$28",
        pershkrimi: "Warm Honey Amber · Soft-Focus Matte",
        fotografia: "Images/Face/Poweder/Kunafa.jpg"
    },
    {
        id: 88,
        emri: "Sugar Cookie",
        cmimi: "$28",
        pershkrimi: "Translucent Soft Ivory · Airbrush Finish",
        fotografia: "Images/Face/Poweder/SugarCookie.jpg"
    },
    {
        id: 89,
        emri: "White Nude",
        cmimi: "$28",
        pershkrimi: "Ultra-Fine Sheer · Flashback-Free Set",
        fotografia: "Images/Face/Poweder/WhiteNude.jpg"
    },
    //----------------------------------Bronzer-------------------------------------//
    {
        id: 90,
        emri: "Chocklatte Matte",
        cmimi: "$26",
        pershkrimi: "Rich Chocolate · Velvety Matte Powder",
        fotografia: "Images/Face/Bronzer/ChocklatteMatte.png.jpg"
    },
    {
        id: 91,
        emri: "Cool Ash Brown",
        cmimi: "$26",
        pershkrimi: "Cool Taupe Contour · Soft Matte Powder",
        fotografia: "Images/Face/Bronzer/CoolAshBrow.png.jpg"
    },
    {
        id: 92,
        emri: "Rich Espresso",
        cmimi: "$26",
        pershkrimi: "Deep Espresso · Buildable Sculpt Powder",
        fotografia: "Images/Face/Bronzer/RichEspresso.png.jpg"
    },
    {
        id: 93,
        emri: "Toasted Chestnut",
        cmimi: "$26",
        pershkrimi: "Warm Chestnut · Sunlit Satin Powder",
        fotografia: "Images/Face/Bronzer/ToastedChestnut.png.jpg"
    },
    {
        id: 94,
        emri: "Warm Caramel",
        cmimi: "$26",
        pershkrimi: "Golden Caramel · Seamless Bronze Powder",
        fotografia: "Images/Face/Bronzer/WarmCaramel.png.jpg"
    },
    {
        id: 95,
        emri: "Charcoal Cocoa",
        cmimi: "$28",
        pershkrimi: "Deep Cocoa · Creamy Blendable Formula",
        fotografia: "Images/Face/Bronzer/CharcoalCocoa.png.jpg"
    },
    {
        id: 96,
        emri: "Chocolate Charm",
        cmimi: "$28",
        pershkrimi: "Rich Dark Chocolate · Dewy Sculpt",
        fotografia: "Images/Face/Bronzer/ChocolateCharm.png.jpg"
    },
    {
        id: 97,
        emri: "Cream Bisque",
        cmimi: "$28",
        pershkrimi: "Warm Bronze Bisque · Second-Skin Glow",
        fotografia: "Images/Face/Bronzer/creamBisque.png.jpg"
    },
    {
        id: 98,
        emri: "Dust Brown",
        cmimi: "$28",
        pershkrimi: "Soft Neutral Taupe · Natural Contour",
        fotografia: "Images/Face/Bronzer/DustBrown.png.jpg"
    },
    {
        id: 99,
        emri: "Toned Up",
        cmimi: "$28",
        pershkrimi: "Medium Warm Bronze · Luminous Finish",
        fotografia: "Images/Face/Bronzer/TonedUp.png.jpg"
    },
    //----------------------------------Highliter-------------------------------------//
    {
        id: 100,
        emri: "Golden Glow",
        cmimi: "$25",
        pershkrimi: "Warm Champagne Gold · Luminous Sheen",
        fotografia: "Images/Face/Highliter/GoldenGlow.png"
    },
    {
        id: 101,
        emri: "Rosé Glow",
        cmimi: "$25",
        pershkrimi: "Soft Rose Gold · Pearlescent Radiance",
        fotografia: "Images/Face/Highliter/RoséGlow.jpg"
    },
    {
        id: 102,
        emri: "Silver Frost",
        cmimi: "$25",
        pershkrimi: "Icy Silver Pearl · Wet-Look Glow",
        fotografia: "Images/Face/Highliter/SilverFrost.jpg"
    },

        //----------------------------------Kits-------------------------------------//
    {
        id: 103,
        emri: "Christmas Glow Kit",
        cmimi: "$68",
        pershkrimi: "Holiday Edition · Lip Gloss, Blush & Keepsake Pouch",
        fotografia: "Images/Kits/Christmaskit.jpg"
    },
    {
        id: 104,
        emri: "Golden Holiday Kit",
        cmimi: "$75",
        pershkrimi: "Limited Christmas Set · Eye Palette, Lipstick & Pouch",
        fotografia: "Images/Kits/CozyChocolateHolidayKit.jpg"
    },
    {
        id: 105,
        emri: "Pink Sugar Kit",
        cmimi: "$45",
        pershkrimi: "Sweet Pink · Lip & Lash Set",
        fotografia: "Images/Kits/Vérune Pink Sugar Lip Kit.png"
    },
    {
        id: 106,
        emri: "Pink Sugar Kit",
        cmimi: "$52",
        pershkrimi: "Vérune Essentials",
        fotografia: "Images/Kits/GoldenKit.png"
    },
     {
        id: 107,
        emri: "Fave Lip Duo",
        cmimi: "$34",
        pershkrimi: "Lip Liner & Gloss · Paired Duo",
        fotografia: "Images/Kits/FavLipDuo.jpg"
    },
     {
        id: 108,
        emri: "Velvet Doll Eye Duo",
        cmimi: "$48",
        pershkrimi: "Doll Lashes & Mascara",
        fotografia: "Images/Kits/LashesKit.jpg"
    },
     {
        id: 109,
        emri: "Golden Hour Trio",
        cmimi: "$96",
        pershkrimi: "Foundation combiend by Bronzer & Highlighter",
        fotografia: "Images/Kits/GoldenhourTrio2.jpg"
    },
    //----------------------------Tools------------------------------
    {
        id: 110,
        emri: "Touch Brushes",
        cmimi: "$58",
        pershkrimi: "Ultra-soft bristles for an effortless, airbrushed finish",
        fotografia: "Images/Kits/Brushes3.jpg"
    },
    {
        id: 111,
        emri: "Eye & Brow Tool",
        cmimi: "$45",
        pershkrimi: "Designed for ultimate precision—shape, sculpt, and blend with ease",
        fotografia: "Images/Kits/Eye & Brow Tool.jpg"
    },
    {
        id: 112,
        emri: "Sponges & Puffs",
        cmimi: "$30",
        pershkrimi: "Ultra-plush sponges and puffs for effortless, airbrushed blending",
        fotografia: "Images/Kits/Sponges & Puffs.jpg",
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

