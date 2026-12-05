const authForm = document.querySelector("#auth-form");
const authStatus = document.querySelector("#auth-status");
const authNameField = document.querySelector(".auth-name-field");
const authConfirmField = document.querySelector(".auth-confirm-field");
const passwordInput = authForm.elements.password;
const confirmPasswordInput = authForm.elements["confirm-password"];
const isSignUp = new URLSearchParams(window.location.search).get("mode") === "signup";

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
authNameField.querySelector("input").required = isSignUp;
confirmPasswordInput.required = isSignUp;
passwordInput.autocomplete = isSignUp ? "new-password" : "current-password";

authForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (isSignUp && passwordInput.value !== confirmPasswordInput.value) {
    authStatus.textContent = "Kata sandi dan konfirmasi kata sandi belum sama.";
    confirmPasswordInput.focus();
    return;
  }
  authStatus.textContent = "Demo autentikasi: backend belum tersedia, jadi akun tidak dibuat dan tidak ada data yang dikirim.";
});

document.querySelector("#google-button").addEventListener("click", () => {
  authStatus.textContent = "Masuk dengan Google belum tersedia karena integrasi OAuth belum dikonfigurasi.";
});
