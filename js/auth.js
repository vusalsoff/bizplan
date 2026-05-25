// js/auth.js - Təhlükəsizlik və Doğrulama məntiqi

import Utils from "./utils.js";

document.addEventListener("DOMContentLoaded", () => {
  // Əgər istifadəçi artıq sistemə daxil olubsa, onu birbaşa Dashboard-a yönləndir
  if (Utils.isAuthenticated()) {
    window.location.replace("dashboard.html");
    return; // Kodun qalan hissəsini işlətməmək üçün
  }

  // --- 1. QEYDİYYAT MƏNTİQİ ---
  const registerForm = document.getElementById("registerForm");
  if (registerForm) {
    const passwordInput = document.getElementById("regPassword");
    const confirmInput = document.getElementById("regConfirmPassword");
    const errorMsg = document.getElementById("passwordMatchError");
    const submitBtn = document.getElementById("regSubmitBtn");

    // Real-time şifrə uyğunluğu yoxlanışı
    const checkPasswordsMatch = () => {
      if (
        confirmInput.value !== "" &&
        passwordInput.value !== confirmInput.value
      ) {
        errorMsg.style.display = "block";
        confirmInput.style.borderColor = "var(--danger)";
        submitBtn.disabled = true;
      } else {
        errorMsg.style.display = "none";
        confirmInput.style.borderColor = "var(--border-subtle)";
        submitBtn.disabled = false;
      }
    };

    passwordInput.addEventListener("input", checkPasswordsMatch);
    confirmInput.addEventListener("input", checkPasswordsMatch);

    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();

      // Xəta varsa, prosesi dayandır
      if (passwordInput.value !== confirmInput.value) {
        Utils.showToast("Şifrələr uyğun gəlmir!", "error");
        return;
      }

      const formData = Utils.getFormDataAsJSON(registerForm);

      // Yüklənmə statusu
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML =
        'Hesab yaradılır... <span style="animation: spin 1s linear infinite;">⏳</span>';
      submitBtn.disabled = true;

      // Backend simulyasiyası (2 saniyə)
      setTimeout(() => {
        // Burada real layihədə API call olacaq
        console.log("Qeydiyyat datası:", formData);

        Utils.showToast("Hesabınız uğurla yaradıldı!", "success");

        // Demo məqsədi ilə token yaradırıq və yönləndiririk
        localStorage.setItem("bizplan_token", "demo_jwt_token_123");
        localStorage.setItem("bizplan_user_name", formData.fullName); // Dashboardda göstərmək üçün

        setTimeout(() => {
          window.location.replace("dashboard.html");
        }, 1000);
      }, 2000);
    });
  }

  // --- 2. GİRİŞ (LOGIN) MƏNTİQİ ---
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    const submitBtn = document.getElementById("loginSubmitBtn");

    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const formData = Utils.getFormDataAsJSON(loginForm);

      submitBtn.innerHTML =
        'Yoxlanılır... <span style="animation: spin 1s linear infinite;">⏳</span>';
      submitBtn.disabled = true;

      // Backend simulyasiyası (1.5 saniyə)
      setTimeout(() => {
        // Sadə yoxlama (Demo məqsədli)
        if (formData.password.length >= 8) {
          Utils.showToast("Giriş uğurludur, yönləndirilirsiniz...", "success");

          localStorage.setItem("bizplan_token", "demo_jwt_token_123");
          // Əgər username yoxdursa, default dəyər təyin edirik
          if (!localStorage.getItem("bizplan_user_name")) {
            localStorage.setItem("bizplan_user_name", "Sahibkar");
          }

          setTimeout(() => {
            window.location.replace("dashboard.html");
          }, 1000);
        } else {
          Utils.showToast("Email və ya şifrə yanlışdır!", "error");
          submitBtn.innerHTML = "Daxil ol";
          submitBtn.disabled = false;
        }
      }, 1500);
    });
  }

  // Qlobal spin animasiyası üçün CSS (ancaq düymələrdə lazım olduqda)
  const style = document.createElement("style");
  style.innerHTML = `@keyframes spin { 100% { transform: rotate(360deg); } }`;
  document.head.appendChild(style);
});
