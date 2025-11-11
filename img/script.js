// ĐĂNG KÝ
function register() {
  const user = document.getElementById("regUser").value.trim();
  const pass = document.getElementById("regPass").value.trim();

  if (!user || !pass) return alert("Vui lòng nhập đủ thông tin!");
  if (localStorage.getItem("user_" + user)) return alert("Tài khoản đã tồn tại!");

  localStorage.setItem("user_" + user, pass);
  alert("Đăng ký thành công!");
  window.location.href = "login.html";
}

// ĐĂNG NHẬP
function login() {
  const user = document.getElementById("logUser").value.trim();
  const pass = document.getElementById("logPass").value.trim();
  const saved = localStorage.getItem("user_" + user);

  if (saved && saved === pass) {
    localStorage.setItem("loggedUser", user);
    alert("Đăng nhập thành công!");
    window.location.href = "index.html";
  } else {
    alert("Sai tài khoản hoặc mật khẩu!");
  }
}

// KIỂM TRA ĐĂNG NHẬP
window.onload = function () {
  const path = window.location.pathname.split("/").pop();
  const user = localStorage.getItem("loggedUser");

  if (path === "index.html") {
    if (!user) {
      alert("Bạn cần đăng nhập trước!");
      window.location.href = "login.html";
    } else {
      document.getElementById("username").innerText = user;
    }
  }
};

// ĐĂNG XUẤT
function logout() {
  localStorage.removeItem("loggedUser");
  alert("Đã đăng xuất!");
  window.location.href = "login.html";
}
