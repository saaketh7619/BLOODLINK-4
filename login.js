emailjs.init("GoD5merb9lhnJGaD5");

let generatedOTP = "";

const emailInput = document.getElementById("email");
const sendOtpBtn = document.getElementById("sendOtpBtn");

const verifyBtn = document.getElementById("verifyBtn");
const otpInput = document.getElementById("otpInput");

const step2 = document.getElementById("step2");

const message = document.getElementById("message");

function generateOTP(){
  return Math.floor(100000 + Math.random() * 900000).toString();
}

sendOtpBtn.addEventListener("click", () => {

  const email = emailInput.value.trim();

  if(email === ""){
    message.innerHTML = "Enter email";
    return;
  }

  generatedOTP = generateOTP();

  const templateParams = {
    email: email,
    passcode: generatedOTP,
    time: "15 minutes"
  };

  sendOtpBtn.innerHTML = "Sending...";

  emailjs.send(
    "service_zyfahvb",
    "template_8t0gvls",
    templateParams
  )
  .then(() => {

    sendOtpBtn.innerHTML = "Send OTP";

    step2.style.display = "block";

    message.innerHTML =
      "OTP sent successfully";

  })
  .catch((error) => {

    console.log(error);

    sendOtpBtn.innerHTML = "Send OTP";

    message.innerHTML =
      "Failed to send OTP";

  });

});

verifyBtn.addEventListener("click", () => {

  const enteredOTP = otpInput.value.trim();

  if(enteredOTP === generatedOTP){

    message.innerHTML =
      "Login Successful ❤️";

    setTimeout(() => {

      window.location.href = "index.html";

    }, 1500);

  }
  else{

    message.innerHTML =
      "Wrong OTP";

  }

});