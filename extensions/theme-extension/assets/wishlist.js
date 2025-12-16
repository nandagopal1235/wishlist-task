document.addEventListener("DOMContentLoaded", () => {
  let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
  const wishlistButtons = document.querySelectorAll(".wishlist-btn");
  wishlistButtons.forEach((button) => {
    const currentProductId = button.dataset.id;
    const alreadyAdded = wishlist.some(
      (item) => item.id === currentProductId
    );
    if (alreadyAdded) {
      button.classList.add("active");
      button.textContent = "❤️ Added to Wishlist";
    }
    button.addEventListener("click", () => {
      const productData = {
        id: button.dataset.id,
        title: button.dataset.title,
        image: button.dataset.image,
        price: button.dataset.price,
        url: button.dataset.url,
      };
      const productIndex = wishlist.findIndex(
        (item) => item.id === productData.id
      );
      if (productIndex === -1) {
        wishlist.push(productData);
        button.classList.add("active");
        button.textContent = "❤️ Added to Wishlist";
      } else {
        wishlist = wishlist.filter(
          (item) => item.id !== productData.id
        );
        button.classList.remove("active");
        button.textContent = "♡ Add to Wishlist";
      }
      localStorage.setItem("wishlist", JSON.stringify(wishlist));
    });
  });
  const wishlistGrid = document.getElementById("wishlistGrid");
  if (!wishlistGrid) return;
  wishlistGrid.innerHTML = "";
  if (wishlist.length === 0) {
    wishlistGrid.innerHTML = "<p>Your wishlist is empty.</p>";
    return;
  }
  wishlist.forEach((item, index) => {
    wishlistGrid.innerHTML += `
      <div class="wishlist-card">
        <img src="${item.image}" alt="${item.title}" />
        <h4>${item.title}</h4>
        <p>${item.price}</p>
        <a href="${item.url}" class="view-btn">View</a>
        <button onclick="removeFromWishlist(${index})">✖</button>
      </div>
    `;
  });
  window.removeFromWishlist = (index) => {
    wishlist.splice(index, 1);
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    location.reload();
  };
});

