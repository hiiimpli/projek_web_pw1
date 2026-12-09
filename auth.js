const authForm = document.querySelector("#auth-form");
const authStatus = document.querySelector("#auth-status");
const authNameField = document.querySelector(".auth-name-field");
const authConfirmField = document.querySelector(".auth-confirm-field");
const passwordInput = authForm.elements.password;
const confirmPasswordInput = authForm.elements["confirm-password"];
const isSignUp = new URLSearchParams(window.location.search).get("mode") === "signup";
const demoAccounts = {
  user: {
    email: "pengguna@ruangkarya.id",
    password: "pengguna123",
    name: "Demo Pengguna",
    role: "user"
  },
  admin: {
    email: "admin@ruangkarya.id",
    password: "admin12345",
    name: "RuangKarya Admin",
    role: "admin"
  }
};

document.querySelector("#auth-title").textContent = isSignUp ? "Buat akun RuangKarya." : "Selamat datang kembali.";
document.querySelector("#auth-intro").textContent = isSignUp
  ? "Bergabung untuk menemukan talenta dan membagikan karya."
  : "Masuk untuk melanjutkan menjelajahi komunitas RuangKarya.";
document.querySelector("#auth-submit").textContent = isSignUp ? "Buat Akun" : "Sign In";
document.querySelector("#auth-switch-copy").textContent = isSignUp ? "Sudah punya akun?" : "Belum punya akun?";
document.querySelector("#auth-switch-link").textContent = isSignUp ? "Sign In" : "Buat akun";
document.querySelector("#auth-switch-link").href = isSignUp ? "auth.html?mode=signin" : "auth.html?mode=signup";
authNameField.hidden = !isSignUp;
authConfirmField.hidden = !isSignUp;
document.querySelector(".demo-accounts").hidden = isSignUp;
authNameField.querySelector("input").required = isSignUp;
confirmPasswordInput.required = isSignUp;
passwordInput.autocomplete = isSignUp ? "new-password" : "current-password";

authForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (isSignUp) {
    if (passwordInput.value !== confirmPasswordInput.value) {
      authStatus.textContent = "Kata sandi dan konfirmasi kata sandi belum sama.";
      confirmPasswordInput.focus();
      return;
    }
    authStatus.textContent = "Pembuatan akun baru belum diaktifkan. Gunakan salah satu akun demo dari halaman Sign In.";
    return;
  }

  const email = authForm.elements.email.value.trim().toLocaleLowerCase("id");
  const account = Object.values(demoAccounts).find((demoAccount) =>
    demoAccount.email === email && demoAccount.password === passwordInput.value
  );
  if (!account) {
    authStatus.textContent = "Email atau kata sandi akun demo tidak cocok.";
    return;
  }

  localStorage.setItem("ruangkarya-demo-role", account.role);
  localStorage.setItem("ruangkarya-demo-name", account.name);
  window.location.href = "index.html";
});

document.querySelectorAll("[data-demo-account]").forEach((button) => {
  button.addEventListener("click", () => {
    const account = demoAccounts[button.dataset.demoAccount];
    if (!account) return;
    authForm.elements.email.value = account.email;
    passwordInput.value = account.password;
    authStatus.textContent = `${button.querySelector("strong").textContent} dipilih. Tekan Sign In untuk masuk.`;
  });
});

document.querySelector("#google-button").addEventListener("click", () => {
  authStatus.textContent = "Masuk dengan Google belum tersedia karena integrasi OAuth belum dikonfigurasi.";
});
