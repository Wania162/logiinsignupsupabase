import supabase from "./config.js";

console.log(supabase);

let Username = document.getElementById("Username");
let email = document.getElementById("exampleInputEmail1");
let password = document.getElementById("exampleInputPassword1");
let submitt = document.getElementById("submitt");
let msg = document.getElementById("msg"); // error/success message

async function signup(e) {
  e.preventDefault();

  const userNameVal = Username.value.trim();
  const emailVal = email.value.trim();
  const passwordVal = password.value.trim();

  // ===== EMPTY VALIDATION =====
  if (userNameVal === "" || emailVal === "" || passwordVal === "") {
    msg.innerText = "All fields are required";
    msg.style.color = "red";
    return;
  }

  // ===== EMAIL VALIDATION =====
  if (!emailVal.includes("@")) {
    msg.innerText = "Enter a valid email";
    return;
  }

  // ===== PASSWORD VALIDATION =====
  if (passwordVal.length < 6) {
    msg.innerText = "Password must be at least 6 characters";
    return;
  }

  try {
    const { data, error } = await supabase.auth.signUp({
      email: emailVal,
      password: passwordVal,
    });

    if (error) {
      msg.innerText = error.message;
      return;
    }

    // ===== SUCCESS =====
    msg.innerText = "Signup successful!";
    msg.style.color = "green";

    Username.value = "";
    email.value = "";
    password.value = "";

    console.log(data);
  } catch (error) {
    console.log(error);
  }
}

submitt.addEventListener("click", signup);
