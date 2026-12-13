// --- AMBIL ELEMEN DOM ---
const previewStage = document.getElementById("preview-stage");
const neuBox = document.getElementById("neu-box");
const inputColor = document.getElementById("input-color");
const hexLabel = document.getElementById("hex-label");

const inputDistance = document.getElementById("input-distance");
const valDistance = document.getElementById("val-distance");

const inputBlur = document.getElementById("input-blur");
const valBlur = document.getElementById("val-blur");

const inputIntensity = document.getElementById("input-intensity");
const valIntensity = document.getElementById("val-intensity");

const cssOutput = document.getElementById("css-output");
const btnCopy = document.getElementById("btn-copy");
const toast = document.getElementById("toast");

// --- 1. KONVERSI WARNA HEX KE RGB & HITUNG CAHAYA/BAYANGAN ---
function adjustColorLuminance(hex, lum) {
    hex = String(hex).replace(/[^0-9a-f]/gi, "");
    if (hex.length < 6) {
        hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
    }

    let rgb = "#";
    for (let i = 0; i < 3; i++) {
        let c = parseInt(hex.substr(i * 2, 2), 16);
        c = Math.round(Math.min(Math.max(0, c + c * lum), 255)).toString(16);
        rgb += ("00" + c).substr(c.length);
    }
    return rgb;
}

// --- 2. UPDATE PRATINJAU & KODE CSS ---
function updateNeumorphism() {
    const baseColor = inputColor.value;
    const distance = parseInt(inputDistance.value);
    const blur = parseInt(inputBlur.value);
    const intensity = parseFloat(inputIntensity.value);

    // Perbarui label nilai kontrol
    hexLabel.textContent = baseColor;
    valDistance.textContent = `${distance}px`;
    valBlur.textContent = `${blur}px`;
    valIntensity.textContent = intensity.toFixed(2);

    // Hitung warna highlight (lebih terang) & shadow (lebih gelap)
    const lightShadow = adjustColorLuminance(baseColor, intensity);
    const darkShadow = adjustColorLuminance(baseColor, -intensity);

    const boxShadowValue = `${distance}px ${distance}px ${blur}px ${darkShadow},\n             -${distance}px -${distance}px ${blur}px ${lightShadow}`;

    // Terapkan ke area pratinjau
    previewStage.style.backgroundColor = baseColor;
    neuBox.style.backgroundColor = baseColor;
    neuBox.style.boxShadow = `${distance}px ${distance}px ${blur}px ${darkShadow}, -${distance}px -${distance}px ${blur}px ${lightShadow}`;

    // Susun kode CSS untuk disalin
    cssOutput.value = `border-radius: 22px;\nbackground: ${baseColor};\nbox-shadow: ${boxShadowValue};`;
}

// --- 3. SALIN KODE CSS ---
btnCopy.addEventListener("click", () => {
    if (!cssOutput.value) return;

    navigator.clipboard.writeText(cssOutput.value).then(() => {
        toast.classList.remove("hidden");
        setTimeout(() => {
            toast.classList.add("hidden");
        }, 1800);
    });
});

// --- EVENT LISTENERS ---
[inputColor, inputDistance, inputBlur, inputIntensity].forEach((el) => {
    el.addEventListener("input", updateNeumorphism);
});

// Inisialisasi awal
updateNeumorphism();