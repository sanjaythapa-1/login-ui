function handlesubmit(event) {
  event.preventDefault();
  const form = document.querySelector("#myform");
  const formData = new FormData(form);

  const email = formData.get("email");
  const password = formData.get("password");

  if (!email || !password) {
    alert("All fields are required!");
  }
  if (!email.includes("@")) {
    alert("Email should include @");
  }
  if (email == "sanjay@gmail.com" && password == "0205") {
    window.location.assign("login.html");
    alert("Login Successful");
  } else {
    alert("Invalid email and password!");
  }
}
