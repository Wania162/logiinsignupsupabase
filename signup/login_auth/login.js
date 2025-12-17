import supabase from "../config.js";

console.log(supabase);

let email = document.getElementById("exampleInputEmail1");
let password = document.getElementById("exampleInputPassword1");
let submitt = document.getElementById("submitt");
let msg = document.getElementById("msg");

async function login(e) {
  e.preventDefault();

  const emailVal = email.value.trim();
  const passwordVal = password.value.trim();

  // ===== EMPTY VALIDATION =====
  if (emailVal === "" || passwordVal === "") {
    msg.innerText = "Email and password are required";
    msg.style.color = "red";
    return;
  }

  // ===== EMAIL VALIDATION =====
  if (!emailVal.includes("@")) {
    msg.innerText = "Enter a valid email";
    return;
  }

  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: emailVal,
      password: passwordVal
    });

    if (error) {
      msg.innerText = error.message;
      return;
    }

    // ===== SUCCESS =====
    msg.innerText = "Login successful!";
    msg.style.color = "green";

    console.log(data);

    email.value = "";
    password.value = "";

  } catch (error) {
    console.log(error);
  }
}

submitt.addEventListener("click", login);
