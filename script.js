// Data Resep yang Sangat Banyak dan Mendunia (untuk semua bahan)
const ALL_RECIPES = [
    // Resep 1: Kue Kering Cokelat Klasik (Tepung, Gula, Mentega, Telur, Cokelat)
    {
        id: 1,
        title: "Classic Chocolate Chip Cookies 🍪",
        image: "placeholder-cookies.jpg", // Gambar placeholder (walau tidak ditampilkan)
        description: "Kue kering klasik yang renyah di luar, lembut di dalam. Favorit seluruh dunia!",
        ingredients: ["tepung terigu", "gula", "mentega", "telur", "cokelat", "baking soda", "garam"],
        instructions: [
            "Panaskan oven hingga 180°C (350°F).",
            "Kocok mentega dan gula hingga lembut dan pucat.",
            "Masukkan telur dan vanila, kocok rata.",
            "Campurkan tepung, baking soda, dan garam. Masukkan ke adonan basah, aduk rata.",
            "Aduk *chocolate chip*.",
            "Sendokkan adonan ke loyang. Panggang 10-12 menit."
        ]
    },
    // Resep 2: Brownies Fudge (Tepung, Gula, Mentega, Telur, Cokelat, Susu)
    {
        id: 2,
        title: "Fudgy Chocolate Brownies 🍫",
        image: "placeholder-brownies.jpg",
        description: "Brownies padat dengan lapisan atas yang renyah dan tekstur *fudgy* di dalamnya.",
        ingredients: ["tepung terigu", "gula", "mentega", "telur", "cokelat", "garam", "susu cair"],
        instructions: [
            "Lelehkan cokelat dan mentega dengan metode *double boiler*.",
            "Kocok telur dan gula hingga tercampur rata (tidak perlu mengembang).",
            "Masukkan campuran cokelat leleh. Aduk rata.",
            "Masukkan tepung terigu dan garam, aduk sebentar.",
            "Panggang di loyang 20x20cm pada suhu 175°C selama 25-30 menit."
        ]
    },
    // Resep 3: Bolu Vanila Sederhana (Tepung, Gula, Mentega, Telur, Susu)
    {
        id: 3,
        title: "Simple Vanilla Pound Cake 🍰",
        image: "placeholder-poundcake.jpg",
        description: "Kue bolu vanila lembut, sempurna untuk camilan sore dengan teh atau kopi.",
        ingredients: ["tepung terigu", "gula", "mentega", "telur", "susu cair", "baking powder", "vanila"],
        instructions: [
            "Kocok mentega dan gula hingga lembut.",
            "Masukkan telur satu per satu, kocok rata.",
            "Campur bahan kering (tepung, baking powder).",
            "Masukkan bahan kering bergantian dengan susu cair, dimulai dan diakhiri dengan tepung.",
            "Panggang dalam loyang *loaf* pada suhu 175°C selama 45-55 menit."
        ]
    },
    // Resep 4: Muffin Pisang Cepat (Tepung, Gula, Telur, Pisang, Minyak)
    {
        id: 4,
        title: "Quick Banana Muffins 🍌",
        image: "placeholder-muffins.jpg",
        description: "Muffin pisang super lembap, mudah dibuat, cocok untuk sarapan atau bekal.",
        ingredients: ["tepung terigu", "gula", "telur", "pisang", "minyak", "baking soda", "garam", "kayu manis"],
        instructions: [
            "Panaskan oven 190°C. Siapkan loyang muffin.",
            "Lumatkan pisang matang.",
            "Campur pisang, telur, gula, dan minyak.",
            "Di wadah lain, campur tepung, baking soda, garam, dan kayu manis.",
            "Gabungkan adonan basah dan kering. Aduk seperlunya.",
            "Isi cetakan muffin hingga 3/4 penuh. Panggang 18-20 menit."
        ]
    },
    // Resep 5: Roti Panggang Kayu Manis (Tepung, Gula, Susu, Ragi, Mentega)
    {
        id: 5,
        title: "Cinnamon Rolls 🥐",
        image: "placeholder-cinnamonrolls.jpg",
        description: "Gulungan roti manis khas Swedia/Amerika dengan aroma kayu manis dan *icing* lembut.",
        ingredients: ["tepung terigu", "gula", "susu cair", "ragi", "mentega", "telur", "kayu manis", "garam"],
        instructions: [
            "Buat adonan roti: Campur ragi, susu hangat, gula. Tambahkan tepung, mentega, telur, dan garam. Uleni hingga kalis.",
            "Istirahatkan adonan 1 jam.",
            "Gilasan adonan, oles mentega, tabur gula dan kayu manis. Gulung.",
            "Potong gulungan, letakkan di loyang. Istirahatkan lagi 30 menit.",
            "Panggang pada 190°C selama 20-25 menit.",
            "Sajikan dengan *cream cheese icing* (gula halus, cream cheese, susu)."
        ]
    },
    // Resep 6: Kue Kelapa Makron (Kelapa, Gula, Telur)
    {
        id: 6,
        title: "Coconut Macaroons 🥥",
        image: "placeholder-macaroons.jpg",
        description: "Kue manis dengan rasa kelapa yang kuat, hanya membutuhkan sedikit bahan.",
        ingredients: ["kelapa parut", "gula", "putih telur", "garam", "vanila"],
        instructions: [
            "Panaskan oven hingga 160°C.",
            "Campurkan kelapa parut, gula, dan garam.",
            "Kocok putih telur hingga sedikit berbusa (tidak perlu kaku).",
            "Campurkan putih telur ke adonan kelapa. Tambahkan vanila.",
            "Sendokkan adonan ke loyang. Panggang 15-20 menit hingga pinggirannya keemasan."
        ]
    },
    // Resep 7: Lemon Loaf Cake (Tepung, Gula, Mentega, Telur, Lemon, Susu)
    {
        id: 7,
        title: "Zesty Lemon Loaf Cake 🍋",
        image: "placeholder-lemonloaf.jpg",
        description: "Kue dengan rasa lemon yang segar dan tekstur lembut. Cocok untuk musim panas.",
        ingredients: ["tepung terigu", "gula", "mentega", "telur", "lemon", "baking powder", "susu cair", "gula halus"],
        instructions: [
            "Parut kulit lemon, peras airnya.",
            "Kocok mentega dan gula hingga lembut. Masukkan telur satu per satu.",
            "Campur tepung dan baking powder. Masukkan ke adonan, bergantian dengan susu dan air perasan lemon.",
            "Panggang dalam loyang *loaf* pada 180°C selama 40-50 menit.",
            "Buat *glaze* dari gula halus dan air lemon. Tuang di atas kue saat masih hangat."
        ]
    },
    // Resep 8: Kue Jahe (Tepung, Mentega, Gula, Jahe)
    {
        id: 8,
        title: "Gingerbread Cookies 🫚",
        image: "placeholder-gingerbread.jpg",
        description: "Kue kering dengan aroma jahe dan rempah yang hangat. Populer di Eropa.",
        ingredients: ["tepung terigu", "gula", "mentega", "jahe bubuk", "telur", "molase", "kayu manis"],
        instructions: [
            "Kocok mentega dan gula hingga lembut.",
            "Masukkan molase dan telur, kocok rata.",
            "Campur tepung dengan semua rempah (jahe, kayu manis) dan baking soda.",
            "Gabungkan adonan. Dinginkan adonan di kulkas 30 menit.",
            "Giling adonan, cetak, dan panggang pada 175°C selama 8-10 menit."
        ]
    },
    // Resep 9: Donat Gula (Tepung, Gula, Telur, Ragi, Minyak, Susu)
    {
        id: 9,
        title: "Fluffy Sugar Doughnuts 🍩",
        image: "placeholder-donuts.jpg",
        description: "Donat klasik yang digoreng sempurna dan ditaburi gula halus. Empuk dan ringan.",
        ingredients: ["tepung terigu", "gula", "ragi", "susu cair", "telur", "mentega", "garam", "minyak"],
        instructions: [
            "Campur ragi dengan susu hangat dan sedikit gula. Biarkan berbusa.",
            "Campur tepung, sisa gula, telur, mentega, dan garam. Tambahkan campuran ragi.",
            "Uleni hingga kalis dan elastis. Istirahatkan 1 jam hingga mengembang dua kali lipat.",
            "Bentuk bulat, istirahatkan 20 menit. Goreng dalam minyak panas sedang hingga kecoklatan.",
            "Angkat, tiriskan, dan taburi gula halus."
        ]
    },
    // Resep 10: Pancake Tiga Bahan (Tepung, Telur, Susu)
    {
        id: 10,
        title: "3-Ingredient Pancakes 🥞",
        image: "placeholder-pancakes.jpg",
        description: "Pancake super cepat dan sederhana hanya dengan tiga bahan utama.",
        ingredients: ["tepung terigu", "telur", "susu cair"],
        instructions: [
            "Kocok telur hingga berbusa.",
            "Masukkan tepung terigu dan susu cair secara bergantian, aduk hingga adonan licin.",
            "Panaskan teflon. Tuang satu sendok sayur adonan.",
            "Masak hingga muncul gelembung, balik, dan masak hingga matang."
        ]
    }
    // Lanjutkan menambah resep lain yang menggunakan bahan-bahan lain yang sudah ada (misalnya: madu, oatmeal, keju, krimer, dll.)
];

// Daftar semua bahan unik (otomatis diambil dari data resep)
const ALL_INGREDIENTS = [...new Set(ALL_RECIPES.flatMap(recipe => recipe.ingredients))]
    .sort((a, b) => a.localeCompare(b)); // Urutkan abjad

// State aplikasi
let selectedIngredients = new Set();

// Elemen DOM
const $ = selector => document.querySelector(selector);
const $$ = selector => document.querySelectorAll(selector);

const elements = {
    heroSection: $('#hero'),
    ingredientsSection: $('#ingredient-selection'),
    recipesSection: $('#recipe-results'),
    ingredientsList: $('#ingredients-list'),
    recipesContainer: $('#recipes-container'),
    showIngredientsBtn: $('#showIngredientsBtn'),
    findRecipesBtn: $('#findRecipesBtn'),
    resetSelectionBtn: $('#resetSelectionBtn'),
    backToIngredientsBtn: $('#backToIngredientsBtn'),
    recipeModal: $('#recipe-modal'),
    modalCloseBtn: $('.close-btn'),
    modalTitle: $('#modal-recipe-title'),
    // modalImage: $('#modal-recipe-image'), // Dihapus karena tidak ada foto
    modalIngredients: $('#modal-recipe-ingredients'),
    modalInstructions: $('#modal-recipe-instructions')
};


/**
 * 1. LOGIKA TAMPILAN
 */

// Fungsi untuk beralih tampilan
function showSection(sectionId) {
    const sections = [elements.heroSection, elements.ingredientsSection, elements.recipesSection];
    sections.forEach(section => {
        if (section && section.id === sectionId) {
            section.classList.remove('hidden');
        } else if (section) {
            section.classList.add('hidden');
        }
    });
    // Pindah ke bagian atas halaman untuk pengalaman pengguna yang lebih baik
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Menampilkan daftar bahan
function renderIngredients() {
    elements.ingredientsList.innerHTML = ''; // Kosongkan
    ALL_INGREDIENTS.forEach(ingredient => {
        const item = document.createElement('div');
        item.classList.add('ingredient-item');
        item.dataset.name = ingredient;
        item.textContent = ingredient.charAt(0).toUpperCase() + ingredient.slice(1); // Kapitalisasi
        if (selectedIngredients.has(ingredient)) {
            item.classList.add('selected');
        }
        item.addEventListener('click', toggleIngredient);
        elements.ingredientsList.appendChild(item);
    });
}

// Menampilkan hasil resep
function renderRecipes(recipes) {
    elements.recipesContainer.innerHTML = ''; // Kosongkan

    if (recipes.length === 0) {
        elements.recipesContainer.innerHTML = `<p style="text-align: center; padding: 20px;">
            😔 Maaf, kami belum menemukan resep yang cocok dengan bahan-bahan yang kamu pilih. 
            Coba pilih bahan yang lain, ya! 💖
        </p>`;
        return;
    }

    recipes.forEach(recipe => {
        const card = document.createElement('div');
        card.classList.add('recipe-card');
        card.dataset.recipeId = recipe.id;

        // Struktur card tanpa gambar
        card.innerHTML = `
            <div class="recipe-card-content">
                <h4>${recipe.title}</h4>
                <p>${recipe.description}</p>
                <small style="color: var(--pink-dark);">Kecocokan: ${recipe.matchCount} Bahan</small>
            </div>
        `;
        card.addEventListener('click', () => openRecipeModal(recipe.id));
        elements.recipesContainer.appendChild(card);
    });
}


/**
 * 2. LOGIKA INTERAKSI
 */

// Menangani pemilihan bahan
function toggleIngredient(event) {
    const item = event.target;
    const ingredientName = item.dataset.name;

    if (selectedIngredients.has(ingredientName)) {
        selectedIngredients.delete(ingredientName);
        item.classList.remove('selected');
    } else {
        selectedIngredients.add(ingredientName);
        item.classList.add('selected');
    }

    // Aktifkan tombol "Cari Resep" jika ada minimal 1 bahan yang dipilih
    elements.findRecipesBtn.disabled = selectedIngredients.size === 0;
}

// Mencari resep berdasarkan bahan yang dipilih
function findRecipes() {
    if (selectedIngredients.size === 0) return;

    // Logika pencarian: resep yang memiliki jumlah kecocokan bahan terbanyak.
    const recipeScores = ALL_RECIPES.map(recipe => {
        // Hitung berapa banyak bahan yang cocok
        const matchCount = Array.from(selectedIngredients).filter(
            ing => recipe.ingredients.includes(ing)
        ).length;
        
        // Berikan skor bobot: semakin banyak bahan yang cocok, semakin tinggi skornya.
        // Formula skor sederhana untuk memprioritaskan kecocokan:
        const score = matchCount - (recipe.ingredients.length - matchCount) * 0.1;

        return {
            ...recipe,
            matchCount,
            score
        };
    }).filter(recipe => recipe.matchCount > 0) // Hanya tampilkan resep dengan minimal 1 bahan cocok
      .sort((a, b) => b.score - a.score); // Urutkan berdasarkan skor tertinggi

    renderRecipes(recipeScores);
    showSection('recipe-results');
}

// Menampilkan detail resep di Modal
function openRecipeModal(recipeId) {
    const recipe = ALL_RECIPES.find(r => r.id === recipeId);
    if (!recipe) return;

    elements.modalTitle.textContent = recipe.title;
    // elements.modalImage.src = recipe.image || 'placeholder.jpg'; // Dihapus
    
    // Bahan-bahan
    elements.modalIngredients.innerHTML = '';
    recipe.ingredients.forEach(ing => {
        const li = document.createElement('li');
        li.textContent = ing.charAt(0).toUpperCase() + ing.slice(1);
        // Beri tanda pada bahan yang dimiliki pengguna
        if (selectedIngredients.has(ing)) {
            li.style.fontWeight = 'bold';
            li.textContent += ' (✔ Kamu Punya)';
        } else {
            li.textContent += ' (❌ Tidak Punya)';
        }
        elements.modalIngredients.appendChild(li);
    });
    
    // Cara Membuat
    elements.modalInstructions.innerHTML = '';
    recipe.instructions.forEach(step => {
        const li = document.createElement('li');
        li.textContent = step;
        elements.modalInstructions.appendChild(li);
    });

    elements.recipeModal.classList.remove('hidden');
}

// Menutup Modal
function closeRecipeModal() {
    elements.recipeModal.classList.add('hidden');
}

// Reset Pilihan Bahan
function resetSelection() {
    selectedIngredients.clear();
    elements.findRecipesBtn.disabled = true;
    renderIngredients(); // Render ulang untuk menghilangkan kelas 'selected'
}


/**
 * 3. INISIALISASI
 */

document.addEventListener('DOMContentLoaded', () => {
    // Muat Bahan saat pertama kali dibuka
    renderIngredients();
    
    // EVENT LISTENERS
    elements.showIngredientsBtn.addEventListener('click', () => {
        showSection('ingredient-selection');
        // Pastikan button di bagian bahan diperbarui statusnya
        elements.findRecipesBtn.disabled = selectedIngredients.size === 0;
    });

    elements.findRecipesBtn.addEventListener('click', findRecipes);
    elements.resetSelectionBtn.addEventListener('click', resetSelection);
    elements.backToIngredientsBtn.addEventListener('click', () => showSection('ingredient-selection'));

    // Modal Events
    elements.modalCloseBtn.addEventListener('click', closeRecipeModal);
    // Tutup modal jika klik di luar area konten
    window.addEventListener('click', (event) => {
        if (event.target === elements.recipeModal) {
            closeRecipeModal();
        }
    });

    // Mulai dari bagian hero
    showSection('hero');
});