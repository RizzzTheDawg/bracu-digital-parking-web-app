

window.addEventListener("load", () => {
  const nav = document.getElementById("navbar");
  const items = nav.querySelectorAll(".logo, .username, .nav-link");


document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const targetId = link.getAttribute("href"); // e.g. "#home"
    const target = document.querySelector(targetId);

    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
});


  // Start tiny circle
  gsap.set(nav, {
    width: 80,
    height: 80,
    borderRadius: "50%",
    opacity: 1,
    padding: 0
  });

  // Expand into full navbar
  gsap.to(nav, {
    width: "70%",
    height: "auto",
    padding: "15px 30px",
    borderRadius: "40px",
    duration: 1.6,
    ease: "expo.inOut",
    delay: 0.2,
    onComplete: () => {
      // Animate in children after expansion
      gsap.from(items, {
        opacity: 0,
        y: -20,
        stagger: 0.15,
        duration: 0.9,
        ease: "power3.out"
      });
    }
  });
});

gsap.from(".welcome-title", {
  y: 150,        // start 150px above
  opacity: 0,     // start invisible
  duration: 2,  // animation duration
  ease: "power4.out",
  delay: 2      // slight delay after navbar animation
});

gsap.from(".welcome-subtitle", {
  y: 150,        // start 150px above
  opacity: 0,     // start invisible
  duration: 2,  // animation duration
  ease: "power4.out",
  delay: 2.5      // slight delay after navbar animation
});
gsap.from(".welcome-tagline", {
  y: 150,        // start 150px above
  opacity: 0,     // start invisible
  duration: 2,  // animation duration
  ease: "power4.out",
  delay: 3      // slight delay after navbar animation
});
gsap.from(".button-container", {
  y: 150,        // start 150px above
  opacity: 0,     // start invisible
  duration: 2,  // animation duration
  ease: "power4.out",
  delay: 3.5      // slight delay after navbar animation
});

document.querySelectorAll(".button-container .btn").forEach(button => {
  button.addEventListener("click", e => {
    e.preventDefault();
    const targetId = button.getAttribute("href"); // e.g. "#vehicle"
    const target = document.querySelector(targetId);

    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
});


// Attach submit event to Vehicle Registration form
document.querySelector(".vehicle-form").addEventListener("submit", async (e) => {
  e.preventDefault(); // prevent default form reload

  // Collect input values
  const studentID = document.querySelector('input[placeholder="Student ID"]').value;
  const VehicleID = document.querySelector('input[placeholder="Vehicle ID"]').value;
  const type = document.querySelector('input[placeholder="Vehicle Type"]').value;
  const brand = document.querySelector('input[placeholder="Vehicle Brand"]').value;

  try {
    // Call your backend API (change URL to your actual endpoint)
    const response = await fetch("http://localhost:5080/vehicle", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ studentID, VehicleID, type, brand})
    });

    const data = await response.json();

    if (response.ok) {
      alert("✅ Vehicle registered successfully!");
      console.log("Response:", data);
    } else {
      alert("❌ Error: " + data.error);
      console.error("Error:", data);
    }
  } catch (err) {
    console.error("Network error:", err);
    alert("⚠️ Could not connect to server.");
  }
});


// Attach submit event to Booking form
document.querySelector(".booking-form").addEventListener("submit", async (e) => {
  e.preventDefault(); // stop page reload

  // Collect input values
  const StudentID = document.querySelector('.booking-form input[name="studentId"]').value;
  const VehicleID = document.querySelector('.booking-form input[name="vehicleId"]').value;
  const StartTime = document.querySelector('.booking-form input[name="startTime"]').value;
  const EndTime = document.querySelector('.booking-form input[name="endTime"]').value;
  const Trx = document.querySelector('.booking-form input[name="trxId"]').value;

  try {
    // Call your backend API (adjust URL to your real booking endpoint)
    const response = await fetch("http://localhost:5080/booking", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ StudentID, VehicleID, StartTime, EndTime, Trx })
    });

    const data = await response.json();

    if (response.ok) {
      alert("✅ Booking created successfully!");
      console.log("Response:", data);
    } else {
      alert("❌ Error: " + data.error);
      console.error("Error:", data);
    }
  } catch (err) {
    console.error("Network error:", err);
    alert("⚠️ Could not connect to server.");
  }
});
