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

