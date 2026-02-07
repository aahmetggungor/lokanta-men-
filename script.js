// RESİM LİSTESİ (Resim isimlerini klasöründekiyle aynı yapmalısın)
const menuData = {
    kahvalti: [
        "images/kahvalti1.png",
        "images/kahvalti2.png",
        "images/kahvalti3.png",
        "images/kahvalti4.png"
    ],
    yemek: [
        "images/anayemek1.png",
        "images/anayemek2.png",
        "images/anayemek3.png"
    ],
    tatli: [
        "images/tatlilar1.png",
        "images/tatlilar2.png"
    ],
    icecek: [
        "images/icecekler1.png"
    ]
};

let currentCategory = []; // Şu anki kategorinin resim listesi
let currentIndex = 0;     // Şu an kaçıncı resimdeyiz

const categorySection = document.getElementById("category-section");
const menuViewer = document.getElementById("menu-viewer");
const menuImage = document.getElementById("menu-image");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const pageCounter = document.getElementById("page-counter");

function openMenu(category) {
    currentCategory = menuData[category]; // Seçilen kategorinin listesini al
    currentIndex = 0; // Her açılışta ilk sayfadan başla
    
    updateImage(); // Resmi güncelle

    categorySection.classList.add("hidden");
    menuViewer.classList.remove("hidden");
    window.scrollTo(0, 0);
}

function changeImage(direction) {
    // İleri (+1) veya Geri (-1) git
    currentIndex += direction;

    // Listenin dışına çıkmayı engelle (Döngü olsun istersen burayı değiştirebiliriz)
    if (currentIndex < 0) {
        currentIndex = currentCategory.length - 1; // Başa dönünce sona git
    } else if (currentIndex >= currentCategory.length) {
        currentIndex = 0; // Sona gelince başa dön
    }

    updateImage();
}

function updateImage() {
    // Resmi değiştir
    menuImage.src = currentCategory[currentIndex];

    // Sayfa sayacını güncelle (Örn: 1 / 3)
    pageCounter.innerText = `Sayfa ${currentIndex + 1} / ${currentCategory.length}`;

    // Eğer sadece 1 resim varsa butonları ve sayacı gizle
    if (currentCategory.length <= 1) {
        prevBtn.style.display = "none";
        nextBtn.style.display = "none";
        pageCounter.style.display = "none";
    } else {
        prevBtn.style.display = "block";
        nextBtn.style.display = "block";
        pageCounter.style.display = "block";
    }
}

function goBack() {
    menuViewer.classList.add("hidden");
    categorySection.classList.remove("hidden");
}