const API = "https://66458542b8925626f8921940.mockapi.io/api/v1/products";

const form = document.getElementById("productForm");
const image = document.getElementById("image");
const productName = document.getElementById("productName");
const category = document.getElementById("category");
const subTitle = document.getElementById("subTitle");
const score = document.getElementById("score");
const newPrice = document.getElementById("newPrice");
const oldPrice = document.getElementById("oldPrice");

const productList = document.getElementById("productList");
const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");

let editId = null;

async function getProducts() {
    const res = await fetch (API)
    const data = await res.json()

    showProducts(data);
}


function showProducts(products){
    productList.innerHTML = "";
    products.forEach((product) => {
        const div = document.createElement("div")

        div.classList = "product-card";
      div.innerHTML = `
            <img>
            <p class="category"></p>
            <h3></h3>
            <p class="subtitle"></p>
            <p class="score"></p>

            <div class="price">
                <span class="new-price"></span>
                <span class="old-price"></span>
            </div>

            <div class="buttons">
                <button class="edit-btn">Tahrirlash</button>
                <button class="delete-btn">O'chirish</button>
            </div>
        `;

    div.querySelector("img").src = product.image;
    div.querySelector("h3").textContent = product.productName;
    div.querySelector(".category").textContent = product.category;
    div.querySelector(".subtitle").textContent = product.subTitle || "";
    div.querySelector(".score").textContent = "⭐️ " + product.score;
    div.querySelector(".new-price").textContent = product.newPrice;
    div.querySelector(".old-price").textContent = product.oldPrice;

    div.querySelector(".delete-btn").onclick = () => deleteProduct(product.id);

        productList.appendChild(div);
    });
}

// 3. Mahsulot yaratish - POST

async function createProduct(product) {
  const res = await fetch(API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(product),
  });

  if (!res.ok) {
    return alert("Mahsulot yaratilmadi");
  }

  form.reset();
  getProducts();
}

// 4. Mahsulotni o'chirish - DELETE

async function deleteProduct(id) {
  const res = await fetch(`${API}/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    return alert("Mahsulot o'chirilmadi");
  }

  if (editId === id) {
    resetForm();
  }

  getProducts();
}


// 7. Formani tozalash

function resetForm() {
  form.reset();

  editId = null;

  submitBtn.textContent = "Mahsulot yaratish";
  cancelBtn.style.display = "none";
}


// 8. Formani yuborish

form.onsubmit = function (e) {
  e.preventDefault();

  const product = {
    image: image.value,
    productName: productName.value,
    category: category.value,
    subTitle: subTitle.value,
    score: score.value,
    newPrice: newPrice.value,
    oldPrice: oldPrice.value,
  };

  if (editId === null) {
    createProduct(product);
  } else {
    // updateProduct(product);
  }
};

// 9. Bekor qilish

cancelBtn.onclick = resetForm;

// Sahifa ochilganda ishga tushadi

getProducts();