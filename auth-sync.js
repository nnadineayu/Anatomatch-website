const API_AUTH_URL =
  "https://patches-finally-projects-uncertainty.trycloudflare.com/api/auth.php";

(function initAnatomatchAuth() {
  const style = document.createElement("style");
  style.textContent = `
    .am-hidden { display: none !important; }
    .am-nav-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      background-color: #ffffff;
      border: 1.5px solid #c7d2fe;
      color: #1e1b4b;
      font-size: 12px;
      font-weight: 700;
      padding: 6px 14px;
      border-radius: 9999px;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
      white-space: nowrap;
    }
    .am-nav-logout {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      background-color: #fef2f2;
      border: 1.5px solid #fecaca;
      color: #dc2626;
      font-size: 12px;
      font-weight: 700;
      padding: 6px 12px;
      border-radius: 9999px;
      cursor: pointer;
      transition: all 0.15s ease;
      white-space: nowrap;
    }
    .am-nav-logout:hover {
      background-color: #fee2e2;
      border-color: #fca5a5;
    }
    .am-modal-card {
      position: relative;
      width: 100%;
      max-width: 420px;
      background: #ffffff;
      border-radius: 24px;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
      padding: 32px;
      margin: auto;
      box-sizing: border-box;
    }
    .am-close-btn {
      position: absolute;
      top: 18px;
      right: 18px;
      width: 32px;
      height: 32px;
      border-radius: 9999px;
      background: #f3f4f6;
      border: none;
      color: #4b5563;
      font-size: 14px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .am-close-btn:hover { background: #e5e7eb; }
    .am-mascot {
      width: 82px;
      height: 82px;
      object-fit: contain;
      margin: 0 auto 8px auto;
      display: block;
    }
    .am-title {
      font-size: 20px;
      font-weight: 700;
      color: #111827;
      text-align: center;
      margin: 0 0 20px 0;
    }
    .am-field { margin-bottom: 14px; text-align: left; }
    .am-label {
      display: block;
      font-size: 12px;
      font-weight: 600;
      color: #1f2937;
      margin-bottom: 6px;
    }
    .am-input-wrap { position: relative; width: 100%; }
    .am-input {
      width: 100%;
      background-color: #e5e7eb;
      color: #1f2937;
      font-size: 13px;
      padding: 11px 14px;
      border: 1.5px solid transparent;
      border-radius: 10px;
      outline: none;
      box-sizing: border-box;
    }
    .am-input:focus {
      background-color: #ffffff;
      border-color: #1e1b4b;
    }
    .am-eye-btn {
      position: absolute;
      top: 50%;
      right: 12px;
      transform: translateY(-50%);
      background: transparent;
      border: none;
      color: #6b7280;
      cursor: pointer;
      padding: 0;
      display: flex;
      align-items: center;
    }
    .am-forgot-row { text-align: right; margin-top: 6px; }
    .am-link-btn {
      background: none;
      border: none;
      padding: 0;
      font-size: 12px;
      font-weight: 600;
      color: #1f2937;
      cursor: pointer;
    }
    .am-link-btn:hover { color: #312e81; text-decoration: underline; }
    .am-submit-btn {
      width: 100%;
      background-color: #1e2bb8;
      color: #ffffff;
      font-size: 13px;
      font-weight: 700;
      padding: 12px;
      border: none;
      border-radius: 10px;
      cursor: pointer;
      margin-top: 8px;
    }
    .am-submit-btn:hover { background-color: #17208f; }
    .am-submit-btn:disabled { opacity: 0.6; cursor: not-allowed; }
    .am-footer-text {
      text-align: center;
      font-size: 12px;
      color: #374151;
      margin-top: 20px;
    }
    .am-alert {
      margin-bottom: 14px;
      padding: 10px 14px;
      border-radius: 10px;
      font-size: 12px;
      font-weight: 600;
      text-align: center;
    }
    .am-alert-error { background-color: #fee2e2; color: #b91c1c; }
    .am-alert-success { background-color: #dcfce7; color: #15803d; }
  `;
  document.head.appendChild(style);

  const eyeIcon = `
    <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
    </svg>
  `;

  const modalWrapper = document.createElement("div");
  modalWrapper.innerHTML = `
    <div
      id="auth-modal-backdrop"
      style="display: none; position: fixed; inset: 0; z-index: 9999; align-items: center; justify-content: center; background-color: rgba(0, 0, 0, 0.5); padding: 16px; overflow-y: auto;"
      onclick="if (event.target === this) closeAuthModal();"
    >
      <div class="am-modal-card">
        <button type="button" onclick="closeAuthModal()" aria-label="Tutup" class="am-close-btn">✕</button>
        <div id="auth-alert" class="am-alert am-hidden"></div>

        <!-- VIEW 1: LOGIN -->
        <div id="view-login">
          <img src="/assets/tommy/wink.png" alt="Tommy Wink" class="am-mascot" />
          <h3 class="am-title">Halo!</h3>
          <form onsubmit="handleLogin(event)">
            <div class="am-field">
              <label class="am-label">Email</label>
              <input type="email" id="login-email" required placeholder="Masukkan email" class="am-input" />
            </div>
            <div class="am-field">
              <label class="am-label">Kata Sandi</label>
              <div class="am-input-wrap">
                <input type="password" id="login-password" required placeholder="Masukkan kata sandi" style="padding-right: 38px;" class="am-input" />
                <button type="button" onclick="togglePassword('login-password', this)" class="am-eye-btn">${eyeIcon}</button>
              </div>
              <div class="am-forgot-row">
                <button type="button" onclick="switchAuthView('forgot')" class="am-link-btn">Lupa kata sandi?</button>
              </div>
            </div>
            <button type="submit" id="btn-submit-login" class="am-submit-btn">Masuk</button>
          </form>
          <p class="am-footer-text">
            Tidak punya akun?
            <button type="button" onclick="switchAuthView('register')" class="am-link-btn" style="text-decoration: underline;">Daftar di sini</button>
          </p>
        </div>

        <!-- VIEW 2: REGISTER -->
        <div id="view-register" class="am-hidden">
          <img src="/assets/tommy/wink.png" alt="Tommy Wink" class="am-mascot" />
          <h3 class="am-title">Buat Akun</h3>
          <form onsubmit="handleRegister(event)">
            <div class="am-field">
              <label class="am-label">Nama</label>
              <input type="text" id="reg-name" required placeholder="Masukkan nama" class="am-input" />
            </div>
            <div class="am-field">
              <label class="am-label">Email</label>
              <input type="email" id="reg-email" required placeholder="Masukkan email" class="am-input" />
            </div>
            <div class="am-field">
              <label class="am-label">Buat Kata Sandi</label>
              <div class="am-input-wrap">
                <input type="password" id="reg-password" required minlength="6" placeholder="Masukkan kata sandi" style="padding-right: 38px;" class="am-input" />
                <button type="button" onclick="togglePassword('reg-password', this)" class="am-eye-btn">${eyeIcon}</button>
              </div>
            </div>
            <div class="am-field">
              <label class="am-label">Konfirmasi Kata Sandi</label>
              <div class="am-input-wrap">
                <input type="password" id="reg-confirm-password" required minlength="6" placeholder="Masukkan kembali kata sandi" style="padding-right: 38px;" class="am-input" />
                <button type="button" onclick="togglePassword('reg-confirm-password', this)" class="am-eye-btn">${eyeIcon}</button>
              </div>
            </div>
            <button type="submit" id="btn-submit-register" class="am-submit-btn">Daftar</button>
          </form>
          <p class="am-footer-text">
            Sudah punya akun?
            <button type="button" onclick="switchAuthView('login')" class="am-link-btn" style="text-decoration: underline;">Masuk di sini</button>
          </p>
        </div>

        <!-- VIEW 3: FORGOT PASSWORD -->
        <div id="view-forgot" class="am-hidden">
          <img src="/assets/tommy/wink.png" alt="Tommy Wink" class="am-mascot" />
          <h3 class="am-title" style="margin-bottom: 6px;">Atur Ulang Sandi</h3>
          <p style="font-size: 12px; color: #6b7280; text-align: center; margin: 0 0 18px 0;">
            Masukkan email terdaftar dan kata sandi baru kamu
          </p>
          <form onsubmit="handleResetPassword(event)">
            <div class="am-field">
              <label class="am-label">Email Terdaftar</label>
              <input type="email" id="forgot-email" required placeholder="Masukkan email" class="am-input" />
            </div>
            <div class="am-field">
              <label class="am-label">Kata Sandi Baru</label>
              <div class="am-input-wrap">
                <input type="password" id="forgot-new-password" required minlength="6" placeholder="Masukkan kata sandi baru" style="padding-right: 38px;" class="am-input" />
                <button type="button" onclick="togglePassword('forgot-new-password', this)" class="am-eye-btn">${eyeIcon}</button>
              </div>
            </div>
            <button type="submit" id="btn-submit-forgot" class="am-submit-btn">Simpan Kata Sandi Baru</button>
          </form>
          <p class="am-footer-text">
            Ingat kata sandi?
            <button type="button" onclick="switchAuthView('login')" class="am-link-btn" style="text-decoration: underline;">Kembali Masuk</button>
          </p>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(modalWrapper.firstElementChild);

  updateAuthUI();
})();

let pendingRedirectUrl = null;

function openAuthModal(view = "login", redirectAfterLogin = null) {
  pendingRedirectUrl = redirectAfterLogin;
  hideAlert();
  switchAuthView(view);
  document.getElementById("auth-modal-backdrop").style.display = "flex";
}

function closeAuthModal() {
  pendingRedirectUrl = null;
  document.getElementById("auth-modal-backdrop").style.display = "none";

  if (window.AM_REQUIRE_LOGIN && !localStorage.getItem("anatomatch_user")) {
    window.location.href = "/course.html";
  }
}

function handleLogout() {
  localStorage.removeItem("anatomatch_user");
  if (window.AM_REQUIRE_LOGIN) {
    window.location.href = "/course.html";
    return;
  }
  updateAuthUI();
}

function switchAuthView(view) {
  hideAlert();
  document.getElementById("view-login").classList.add("am-hidden");
  document.getElementById("view-register").classList.add("am-hidden");
  document.getElementById("view-forgot").classList.add("am-hidden");
  document.getElementById(`view-${view}`).classList.remove("am-hidden");
}

function showAlert(message, isSuccess = false) {
  const box = document.getElementById("auth-alert");
  box.textContent = message;
  box.classList.remove("am-hidden", "am-alert-error", "am-alert-success");
  box.classList.add(isSuccess ? "am-alert-success" : "am-alert-error");
}

function hideAlert() {
  const box = document.getElementById("auth-alert");
  if (box) box.classList.add("am-hidden");
}

function togglePassword(inputId, btn) {
  const input = document.getElementById(inputId);
  if (input.type === "password") {
    input.type = "text";
    btn.style.color = "#1e2bb8";
  } else {
    input.type = "password";
    btn.style.color = "#6b7280";
  }
}

async function handleLogin(e) {
  e.preventDefault();
  hideAlert();
  const btn = document.getElementById("btn-submit-login");
  const email = document.getElementById("login-email").value.trim();
  const password = document.getElementById("login-password").value;

  btn.disabled = true;
  btn.textContent = "Memproses...";

  try {
    const res = await fetch(API_AUTH_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "login", email, password }),
    });
    const data = await res.json();
    if (data.status === "success" && data.user) {
      localStorage.setItem("anatomatch_user", JSON.stringify(data.user));
      showAlert("Berhasil masuk! Akun tersinkronisasi.", true);
      updateAuthUI();
      setTimeout(() => {
        const target = pendingRedirectUrl;
        closeAuthModal();
        if (target) window.location.href = target;
      }, 700);
    } else {
      showAlert(data.message || "Email atau kata sandi salah.", false);
    }
  } catch (err) {
    showAlert(
      "Gagal terhubung ke server. Pastikan Apache & MySQL di XAMPP aktif.",
      false,
    );
  } finally {
    btn.disabled = false;
    btn.textContent = "Masuk";
  }
}

async function handleRegister(e) {
  e.preventDefault();
  hideAlert();
  const btn = document.getElementById("btn-submit-register");
  const name = document.getElementById("reg-name").value.trim();
  const email = document.getElementById("reg-email").value.trim();
  const password = document.getElementById("reg-password").value;
  const confirmPassword = document.getElementById("reg-confirm-password").value;

  if (password !== confirmPassword) {
    showAlert("Konfirmasi kata sandi tidak cocok.", false);
    return;
  }

  btn.disabled = true;
  btn.textContent = "Mendaftarkan...";

  try {
    const res = await fetch(API_AUTH_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "register", name, email, password }),
    });
    const data = await res.json();
    if (data.status === "success" && data.user) {
      localStorage.setItem("anatomatch_user", JSON.stringify(data.user));
      showAlert(
        "Pendaftaran berhasil! Akun aktif di website & aplikasi.",
        true,
      );
      updateAuthUI();
      setTimeout(() => {
        const target = pendingRedirectUrl;
        closeAuthModal();
        if (target) window.location.href = target;
      }, 800);
    } else {
      showAlert(data.message || "Gagal mendaftarkan akun.", false);
    }
  } catch (err) {
    showAlert(
      "Gagal terhubung ke server. Pastikan Apache & MySQL di XAMPP aktif.",
      false,
    );
  } finally {
    btn.disabled = false;
    btn.textContent = "Daftar";
  }
}

async function handleResetPassword(e) {
  e.preventDefault();
  hideAlert();
  const btn = document.getElementById("btn-submit-forgot");
  const email = document.getElementById("forgot-email").value.trim();
  const newPassword = document.getElementById("forgot-new-password").value;

  btn.disabled = true;
  btn.textContent = "Menyimpan...";

  try {
    const res = await fetch(API_AUTH_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "reset_password",
        email,
        new_password: newPassword,
      }),
    });
    const data = await res.json();
    if (data.status === "success") {
      showAlert(data.message, true);
      setTimeout(() => switchAuthView("login"), 1200);
    } else {
      showAlert(data.message || "Gagal memperbarui kata sandi.", false);
    }
  } catch (err) {
    showAlert(
      "Gagal terhubung ke server. Pastikan Apache & MySQL di XAMPP aktif.",
      false,
    );
  } finally {
    btn.disabled = false;
    btn.textContent = "Simpan Kata Sandi Baru";
  }
}

function handleLogout() {
  localStorage.removeItem("anatomatch_user");
  updateAuthUI();
}

function updateAuthUI() {
  const isLoggedIn = Boolean(localStorage.getItem("anatomatch_user"));
  const nav = document.querySelector("header nav");

  if (nav) {
    const oldAuthBlock = document.getElementById("am-dynamic-nav");
    if (oldAuthBlock) oldAuthBlock.remove();

    const staticMulai = nav.querySelector('a[href="/course.html"]');
    if (staticMulai) staticMulai.style.display = "none";

    const authContainer = document.createElement("div");
    authContainer.id = "am-dynamic-nav";
    authContainer.style.display = "inline-flex";
    authContainer.style.alignItems = "center";
    authContainer.style.gap = "8px";

    if (isLoggedIn) {
      const user = JSON.parse(localStorage.getItem("anatomatch_user"));
      authContainer.innerHTML = `
        <div class="am-nav-pill">
          <span>Halo, ${user.name}</span>
        </div>
        <button type="button" onclick="handleLogout()" class="am-nav-logout" title="Keluar dari akun">
          <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          Keluar
        </button>
      `;
    } else {
      authContainer.innerHTML = `
        <button
          type="button"
          onclick="openAuthModal('login')"
          class="bg-indigo-800 text-white px-5 py-1.5 rounded-full hover:bg-indigo-900 transition cursor-pointer font-semibold"
        >
          Masuk
        </button>
      `;
    }

    nav.appendChild(authContainer);
  }

  // 1. Atur tombol di Hero Section index.html:
  const heroLoginBtn = document.getElementById("hero-login-btn");
  const heroStartBtn = document.querySelector("#hero-start-btn button");

  if (heroLoginBtn) {
    heroLoginBtn.style.display = isLoggedIn ? "none" : "inline-block";
  }

  if (heroStartBtn) {
    if (isLoggedIn) {
      heroStartBtn.className =
        "bg-indigo-800 text-white px-6 py-2 w-40 rounded-lg font-medium text-sm hover:bg-indigo-900 transition cursor-pointer";
    } else {
      heroStartBtn.className =
        "border border-indigo-800 text-indigo-800 px-6 py-2 w-40 rounded-lg font-medium text-sm hover:bg-indigo-50 transition cursor-pointer";
    }
  }

  // 2. Buka/tutup gembok kartu Sistem Pencernaan di course.html
  const pencernaanLock = document.getElementById("lock-pencernaan");
  if (pencernaanLock) {
    pencernaanLock.style.display = isLoggedIn ? "none" : "flex";
  }

  // 3. Sembunyikan konten halaman yang wajib login (course-pencernaan.html) sampai login berhasil
  const mainContent = document.querySelector("main");
  if (window.AM_REQUIRE_LOGIN && mainContent) {
    mainContent.style.visibility = isLoggedIn ? "visible" : "hidden";
  }
}

function handleCourseCardClick(event, type, targetUrl) {
  const isLoggedIn = Boolean(localStorage.getItem("anatomatch_user"));

  if (!isLoggedIn) {
    event.preventDefault();
    const redirectAfter = type === "login_unlock" ? targetUrl : null;
    openAuthModal("login", redirectAfter);
  }
}
