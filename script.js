const dictionary = [
    { id: "Aku", en: "I", vhl: "Ijk" },
    { id: "Kamu", en: "You", vhl: "Ĵu" },
    { id: "Dia laki-laki", en: "He", vhl: "Hae" },
    { id: "Dia perempuan", en: "She", vhl: "Sae" },
    { id: "Makan", en: "Eat", vhl: "Etën" },
    { id: "Minum", en: "Drink", vhl: "Drëunk" },
    { id: "Rumah", en: "House", vhl: "Heus" },
    { id: "Air", en: "Water", vhl: "Wacër" },
    { id: "Merah", en: "Red", vhl: "Rut" },
    { id: "Besar", en: "Big", vhl: "Grod" },
    { id: "Kecil", en: "Small", vhl: "Klejn" }
];

function translateText() {
    const input = document.getElementById("inputText").value;
    const source = document.getElementById("sourceLang").value;
    const target = document.getElementById("targetLang").value;

    const result = input.split(/\s+/).map(word => {
        const clean = word.toLowerCase().replace(/[.,!?]/g, "");

        const found = dictionary.find(item =>
            item[source].toLowerCase() === clean
        );

        return found ? found[target] : word;
    });

    document.getElementById("outputText").textContent =
        result.join(" ");
}