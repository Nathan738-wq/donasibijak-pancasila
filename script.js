function login() {
    const user = document.getElementById("user");
    const pass = document.getElementById("pass");
    const message = document.getElementById("loginMessage");

    if (!user || !pass || !message) return;

    const username = user.value.trim();
    const password = pass.value.trim();

    if (username === "" || password === "") {
        message.innerHTML = "Username dan Password harus diisi!";
        message.className = "text-center text-red-600 font-medium mt-4";
        return;
    }

    if (username === "mahasiswa" && password === "123456") {
        message.innerHTML = "Login berhasil, mengalihkan...";
        message.className = "text-center text-green-600 font-medium mt-4";

        localStorage.setItem("isLogin", "true");
        localStorage.setItem("username", username);

        setTimeout(() => {
            window.location.href = "index.html";
        }, 1000);
    } else {
        message.innerHTML = "Username atau Password salah!";
        message.className = "text-center text-red-600 font-medium mt-4";
    }
}

function logout() {
    localStorage.removeItem("isLogin");
    localStorage.removeItem("username");

    window.location.href = "login.html";
}

function loadNavbarUser() {
    const navRight = document.getElementById("nav-right");
    const mobileNavRight = document.getElementById("mobile-nav-right");

    const isLogin = localStorage.getItem("isLogin");
    const username = localStorage.getItem("username") || "User";

    let content = "";

    if (isLogin === "true") {
        content = `
            <div class="flex items-center gap-2">
                <span class="font-semibold text-red-700">${username}</span>
                <button
                    onclick="logout()"
                    class="bg-red-600 text-white px-4 py-2 rounded-xl hover:bg-red-700"
                >
                    Logout
                </button>
            </div>
        `;
    } else {
        content = `
            <a
                href="login.html"
                class="bg-red-600 text-white px-4 py-2 rounded-xl hover:bg-red-700"
            >
                Login
            </a>
        `;
    }

    if (navRight) navRight.innerHTML = content;
    if (mobileNavRight) mobileNavRight.innerHTML = content;
}

function initMobileMenu() {
    const menuBtn = document.getElementById("menuBtn");
    const mobileMenu = document.getElementById("mobileMenu");

    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener("click", function () {
            mobileMenu.classList.toggle("hidden");
        });
    }
}

let programAktif = "Bantuan Bencana";
let nominalDonasi = 0;

const dataProgram = {
    "Bantuan Bencana": {
        target: 10000000,
        terkumpul: 4500000
    },
    "Pendidikan": {
        target: 8000000,
        terkumpul: 3200000
    },
    "Kesehatan": {
        target: 12000000,
        terkumpul: 6500000
    }
};

function rupiah(angka) {
    return "Rp " + angka.toLocaleString("id-ID");
}

function updateProgress() {
    const progressBar = document.getElementById("progressBar");
    const terkumpul = document.getElementById("terkumpul");
    const target = document.getElementById("target");

    if (!progressBar || !terkumpul || !target) return;

    const data = dataProgram[programAktif];
    const persen = (data.terkumpul / data.target) * 100;

    progressBar.style.width = persen + "%";
    terkumpul.textContent = "Terkumpul: " + rupiah(data.terkumpul);
    target.textContent = "Target: " + rupiah(data.target);
}

function pilihProgram(element, namaProgram) {
    const cards = document.querySelectorAll(".campaign");

    cards.forEach(function (card) {
        card.classList.remove("selected");
    });

    element.classList.add("selected");
    programAktif = namaProgram;

    updateProgress();
}

function prosesDonasi() {
    const amountInput = document.getElementById("amount");

    if (!amountInput) return;

    const nominal = parseInt(amountInput.value);

    if (isNaN(nominal) || nominal <= 0) {
        alert("Masukkan nominal donasi yang valid!");
        return;
    }

    nominalDonasi = nominal;

    const paymentModal = document.getElementById("paymentModal");

    if (paymentModal) {
        paymentModal.classList.remove("hidden");
    }
}

function pilihMetode(metode) {
    const detail = document.getElementById("detailPembayaran");
    const namaMetode = document.getElementById("namaMetode");

    if (detail) {
        detail.classList.remove("hidden");
    }

    if (namaMetode) {
        namaMetode.innerText = metode;
    }
}

function tutupPembayaran() {
    const paymentModal = document.getElementById("paymentModal");

    if (paymentModal) {
        paymentModal.classList.add("hidden");
    }
}

function konfirmasiPembayaran() {
    dataProgram[programAktif].terkumpul += nominalDonasi;

    updateProgress();

    const paymentModal = document.getElementById("paymentModal");
    const successModal = document.getElementById("successModal");
    const successText = document.getElementById("successText");
    const amountInput = document.getElementById("amount");

    if (paymentModal) {
        paymentModal.classList.add("hidden");
    }

    if (successModal && successText) {
        successText.innerHTML =
            `Terima kasih telah berdonasi sebesar <b>${rupiah(nominalDonasi)}</b><br>
            untuk program <b>${programAktif}</b>.`;

        successModal.classList.remove("hidden");
    }

    if (amountInput) {
        amountInput.value = 50000;
    }
}

function closeModal() {
    const modal = document.getElementById("successModal");

    if (modal) {
        modal.classList.add("hidden");
    }
}
function cekLogin() {
    const halamanLogin =
        window.location.pathname.includes("login.html");

    if (halamanLogin) return;

    const isLogin = localStorage.getItem("isLogin");

    if (isLogin !== "true") {
        window.location.href = "login.html";
    }
}

function cekLoginPage() {
    const halamanLogin =
        window.location.pathname.includes("login.html");

    if (!halamanLogin) return;

    const isLogin = localStorage.getItem("isLogin");

    if (isLogin === "true") {
        window.location.href = "index.html";
    }
}

document.addEventListener("DOMContentLoaded", function () {
    cekLogin();
    cekLoginPage();
    loadNavbarUser();
    initMobileMenu();
    updateProgress();
});
