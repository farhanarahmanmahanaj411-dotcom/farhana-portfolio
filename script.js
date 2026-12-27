const medicines = [
    { id: 1, name: "নাপা এক্সটেন্ড (Napa Extend)", company: "Beximco Pharma", price: 20, icon: "fa-pills" },
    { id: 2, name: "সেকলো ২০ (Seclo 20)", company: "Square Pharma", price: 60, icon: "fa-capsules" },
    { id: 3, name: "ফেভারিট ভিটামিন সি", company: "Incepta Pharma", price: 45, icon: "fa-tablets" },
    { id: 4, name: "ওরস্যালাইন-এন (Orsaline-N)", company: "SMC", price: 10, icon: "fa-box-open" },
    { id: 5, name: "ফাস্টেক্স অ্যান্টিসেপটিক", company: "Renata Limited", price: 85, icon: "fa-pump-medical" },
    { id: 6, name: "ডিজিটাল থার্মোমিটার", company: "Meditech", price: 250, icon: "fa-thermometer" }
];

let cart = [];

function displayMedicines(list) {
    const container = document.getElementById("medicine-list");
    container.innerHTML = "";

    if (list.length === 0) {
        container.innerHTML = "<p>কোনো ওষুধ খুঁজে পাওয়া যায়নি।</p>";
        return;
    }

    list.forEach(med => {
        const card = document.createElement("div");
        card.className = "medicine-card";
        card.innerHTML = `
            <i class="fas ${med.icon}"></i>
            <h3>${med.name}</h3>
            <p class="company">${med.company}</p>
            <p class="price">৳${med.price}</p>
            <button class="add-btn" onclick="addToCart(${med.id})">কার্টে যোগ করুন</button>
        `;
        container.appendChild(card);
    });
}

function searchMedicine() {
    const query = document.getElementById("searchInput").value.toLowerCase();
    const filtered = medicines.filter(med =>
        med.name.toLowerCase().includes(query) ||
        med.company.toLowerCase().includes(query)
    );
    displayMedicines(filtered);
}

document.getElementById("searchInput").addEventListener("input", searchMedicine);

function addToCart(id) {
    const med = medicines.find(m => m.id === id);
    cart.push(med);
    updateCartUI();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

function updateCartUI() {
    document.getElementById("cart-count").innerText = cart.length;
    const cartItemsContainer = document.getElementById("cart-items");
    const cartTotalElement = document.getElementById("cart-total");

    cartItemsContainer.innerHTML = "";
    let total = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `<p class="empty-cart">আপনার কার্ট বর্তমানে খালি।</p>`;
    } else {
        cart.forEach((item, index) => {
            total += item.price;
            const div = document.createElement("div");
            div.className = "cart-item";
            div.innerHTML = `
                <div>
                    <strong>${item.name}</strong><br>
                    <span>৳${item.price}</span>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${index})">বাদ দিন</button>
            `;
            cartItemsContainer.appendChild(div);
        });
    }

    cartTotalElement.innerText = total;
}

function toggleCart() {
    document.getElementById("cartSidebar").classList.toggle("open");
}

function checkout() {
    if (cart.length === 0) {
        alert("আপনার কার্ট খালি! দয়া করে আগে ওষুধ যোগ করুন।");
        return;
    }
    alert("আপনার অর্ডারটি সফলভাবে গৃহীত হয়েছে! মোট বিল: ৳" + document.getElementById("cart-total").innerText);
    cart = [];
    updateCartUI();
    toggleCart();
}

function submitPrescription(event) {
    event.preventDefault();
    document.getElementById("formMessage").innerText = "ধন্যবাদ! আপনার প্রেসক্রিপশন জমা হয়েছে। শীঘ্রই আমরা আপনার সাথে যোগাযোগ করব।";
    document.getElementById("prescriptionForm").reset();
}

displayMedicines(medicines);
