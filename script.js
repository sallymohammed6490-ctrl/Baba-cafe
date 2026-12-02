const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "إغلاق القائمة" : "فتح القائمة"
  );

  menuToggle.textContent = isOpen ? "✕" : "☰";
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "فتح القائمة");
    menuToggle.textContent = "☰";
  });
});

const WA_NUMBER = "201XXXXXXXXX";
let cart = {};

document.querySelectorAll('.add-btn').forEach(b => {
  b.addEventListener('click', () => {
    const n = b.dataset.name, p = Number(b.dataset.price);
    cart[n] = { price: p, qty: (cart[n]?.qty || 0) + 1 };
    renderCart();
  });
});

function changeQty(name, d) {
  cart[name].qty += d;
  if (cart[name].qty <= 0) delete cart[name];
  renderCart();
}

function renderCart() {
  var box = document.getElementById('cart-items');
  var names = Object.keys(cart);
  var total = 0;
  var lines = [];
  var html = '';

  if (names.length === 0) {
    html = '<p>السلة فاضية</p>';
  } else {
    names.forEach(function (n) {
      var item = cart[n];
      var sub = item.price * item.qty;
      total += sub;
      lines.push(n + ' x ' + item.qty);
      html += '<div class="cart-row">' +
        '<span>' + n + '</span>' +
        '<span>' +
        '<button data-act="minus" data-name="' + n + '">−</button> ' +
        item.qty + ' ' +
        '<button data-act="plus" data-name="' + n + '">+</button>' +
        '</span>' +
        '<span>' + sub + ' ج</span>' +
        '</div>';
    });
  }

  box.innerHTML = html;
  document.getElementById('cart-total').textContent = total;

  var msg = 'طلب جديد:\n' + lines.join('\n') + '\nالإجمالي: ' + total + ' ج';
  document.getElementById('send-order').href =
    'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(msg);
}

document.getElementById('cart-items').addEventListener('click', function (e) {
  var act = e.target.dataset.act;
  var name = e.target.dataset.name;
  if (act === 'plus') changeQty(name, 1);
  if (act === 'minus') changeQty(name, -1);
});

document.getElementById('clear-cart').addEventListener('click', function () {
  cart = {};
  renderCart();
});

renderCart();