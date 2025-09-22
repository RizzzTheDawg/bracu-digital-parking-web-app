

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



  gsap.set(nav, {
    width: 80,
    height: 80,
    borderRadius: "50%",
    opacity: 1,
    padding: 0
  });


  gsap.to(nav, {
    width: "70%",
    height: "auto",
    padding: "15px 30px",
    borderRadius: "40px",
    duration: 1.6,
    ease: "expo.inOut",
    delay: 0.2,
    onComplete: () => {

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
  y: 150,
  opacity: 0,
  duration: 2,
  ease: "power4.out",
  delay: 2
});

gsap.from(".welcome-subtitle", {
  y: 150,
  opacity: 0,
  duration: 2,
  ease: "power4.out",
  delay: 2.5
});
gsap.from(".welcome-tagline", {
  y: 150,
  opacity: 0,
  duration: 2,
  ease: "power4.out",
  delay: 3
});
gsap.from(".button-container", {
  y: 150,
  opacity: 0,
  duration: 2,
  ease: "power4.out",
  delay: 3.5
});

document.querySelectorAll(".button-container .btn").forEach(button => {
  button.addEventListener("click", e => {
    e.preventDefault();
    const targetId = button.getAttribute("href");
    const target = document.querySelector(targetId);

    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
});


document.querySelector(".vehicle-form").addEventListener("submit", async (e) => {
  e.preventDefault();


  const studentID = document.querySelector('input[placeholder="Student ID"]').value;
  const VehicleID = document.querySelector('input[placeholder="Vehicle ID"]').value;
  const type = document.querySelector('input[placeholder="Vehicle Type"]').value;
  const brand = document.querySelector('input[placeholder="Vehicle Brand"]').value;

  try {

    const response = await fetch("http://localhost:5080/vehicle", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ studentID, VehicleID, type, brand})
    });

    const data = await response.json();

    if (response.ok) {
      alert("Vehicle registered successfully!");
      console.log("Response:", data);
    } else {
      alert("Error: " + data.error);
      console.error("Error:", data);
    }
  } catch (err) {
    console.error("Network error:", err);
    alert("Could not connect to server.");
  }
});


document.querySelector(".booking-form").addEventListener("submit", async (e) => {
  e.preventDefault();


  const StudentID = document.querySelector('.booking-form input[name="studentId"]').value;
  const VehicleID = document.querySelector('.booking-form input[name="vehicleId"]').value;
  const StartTime = document.querySelector('.booking-form input[name="startTime"]').value;
  const EndTime = document.querySelector('.booking-form input[name="endTime"]').value;
  const Trx = document.querySelector('.booking-form input[name="trxId"]').value;

  try {

    const response = await fetch("http://localhost:5080/booking", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ StudentID, VehicleID, StartTime, EndTime, Trx })
    });

    const data = await response.json();

    if (response.ok) {
      alert(" Booking created successfully!");
      console.log("Response:", data);
    } else {
      alert(" Error: " + data.error);
      console.error("Error:", data);
    }
  } catch (err) {
    console.error("Network error:", err);
    alert("Could not connect to server.");
  }
});
