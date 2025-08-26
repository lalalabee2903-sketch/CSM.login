function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  if (user === "admin" && pass === "1234") {
    alert("เข้าสู่ระบบสำเร็จ ✅");
    window.location.href = "page1index.html";
  } else {
    alert("❌ รหัสผู้ใช้หรือรหัสผ่านไม่ถูกต้อง");
  }
}
