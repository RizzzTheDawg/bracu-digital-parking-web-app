let signupMode = false;

function toggleSignup(enable) {
  signupMode = enable;
  const left = document.getElementById("leftPanel");
  const right = document.getElementById("rightPanel");
  const signinBox = document.getElementById("signinBox");
  const signupBox = document.getElementById("signupBox");
  const welcomeBox = document.getElementById("welcomeBox");

  if (signupMode) {
    gsap.to(left, { width: "15%", duration: 2, ease: "expo.inOut", clipPath: "ellipse(80% 100% at 0% 50%)" });
    gsap.to(right, { width: "85%", duration: 2, ease: "expo.inOut", clipPath: "ellipse(140% 100% at 100% 50%)" });

    gsap.to(signinBox, { x: 250, opacity: 0, duration: 1, ease: "power2.inOut", onComplete: () => {
      signinBox.classList.add("hidden");
    }});

    gsap.to(welcomeBox, { x: 250, opacity: 0, duration: 1, ease: "power2.inOut", onComplete: () => {
      welcomeBox.classList.add("hidden");
    }});

    signupBox.classList.remove("hidden");
    gsap.fromTo(signupBox, { x: -250, opacity: 0 }, { x: 0, opacity: 1, duration: 1.2, ease: "power2.out", delay: 0.2 });

    gsap.from(".input-field", { opacity: 0, y: 25, stagger: 0.07, delay: 0.5, duration: 0.6, ease: "power2.out" });

  } else {
    gsap.to(left, { width: "70%", duration: 1.2, ease: "expo.inOut", clipPath: "ellipse(140% 100% at 0% 50%)" });
    gsap.to(right, { width: "60%", duration: 1.2, ease: "expo.inOut", clipPath: "ellipse(80% 100% at 100% 50%)" });

    gsap.to(signupBox, { x: -250, opacity: 0, duration: 1, ease: "power2.inOut", onComplete: () => {
      signupBox.classList.add("hidden");
    }});

    signinBox.classList.remove("hidden");
    gsap.fromTo(signinBox, { x: 250, opacity: 0 }, { x: 0, opacity: 1, duration: 1.2, ease: "power2.out", delay: 0.2 });

    welcomeBox.classList.remove("hidden");
    gsap.fromTo(welcomeBox, { x: -250, opacity: 0 }, { x: 0, opacity: 1, duration: 1.2, ease: "power2.out", delay: 0.3 });
  }
}


document.getElementById("leftPanel").addEventListener("click", () => {
  if (signupMode) toggleSignup(false);
});


async function registerUser() {
  const payload = {
    studentID: document.getElementById("studentID").value,
    first_name: document.getElementById("firstName").value,
    last_name: document.getElementById("lastName").value,
    Gsuit: document.getElementById("gsuit").value,
    depertment: document.getElementById("department").value,
    password: document.getElementById("password").value
  };

  try {
    const res = await fetch("http://localhost:5080/user", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const data = await response.json();
     if (response.ok) {
      alert("✅ Account created successfully!");
      console.log("Response:", data);
    } else {
      alert("❌ Error: " + data.error);
      console.error("Error:", data);
    }
  } catch (err) {
    console.error("Network error:", err);
    alert("⚠️ Could not connect to server.");
  }
}


async function login() {
  const payload = {
    studentID: document.getElementById("studentID1").value,
    password: document.getElementById("password1").value
  };

  try {
    const res = await fetch("http://localhost:5080/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    if (res.ok) {
      window.location.href = "user.html";
    } else {
      const message = await res.text();
      alert("Login Failed: " + message);
    }
  } catch (err) {
    console.error("Error:", err);
    alert("Something went wrong. Please try again.");
  }
}