// ---------- Calculate BMI ----------
function calculateBMI() {
  const height = document.getElementById("height").value;
  const weight = document.getElementById("weight").value;

  if (!height || !weight || height <= 0 || weight <= 0) {
    alert("⚠️ Please enter valid height and weight!");
    return;
  }

  const bmi = (weight / ((height / 100) ** 2)).toFixed(2);
  document.getElementById("bmi-value").innerText = `Your BMI: ${bmi}`;

  let category, advice, diet, exercise, color;
  if (bmi < 18.5) {
    category = "Underweight 🥗";
    advice = "You may need to eat more nutritious foods and gain weight safely.";
    diet = "Add more calories: nuts, dairy, rice, and proteins.";
    exercise = "Light weight training and yoga to build muscle.";
    color = "#f1c40f";
  } else if (bmi < 25) {
    category = "Normal ✅";
    advice = "Great! Maintain your healthy lifestyle.";
    diet = "Balanced diet with fruits, vegetables, and lean proteins.";
    exercise = "30 mins of moderate activity daily.";
    color = "#2ecc71";
  } else if (bmi < 30) {
    category = "Overweight ⚠️";
    advice = "Exercise regularly and reduce high-calorie foods.";
    diet = "Low-carb, high-fiber meals. Avoid sugary drinks.";
    exercise = "Cardio like walking or cycling 30–45 mins.";
    color = "#e67e22";
  } else {
    category = "Obese ❌";
    advice = "Consult a doctor for a personalized plan.";
    diet = "Calorie-controlled diet, avoid junk food.";
    exercise = "Low-impact workouts: swimming, walking.";
    color = "#e74c3c";
  }

  document.getElementById("bmi-category").innerText = `Health Category: ${category}`;
  document.getElementById("bmi-category").style.color = color;
  document.getElementById("bmi-advice").innerText = advice;
  document.getElementById("diet-plan").innerText = diet;
  document.getElementById("exercise-plan").innerText = exercise;

  // Save to history
  const entry = {
    date: new Date().toLocaleString(),
    bmi,
    category,
    diet,
    exercise,
  };
  let history = JSON.parse(localStorage.getItem("bmiHistory")) || [];
  history.unshift(entry);
  localStorage.setItem("bmiHistory", JSON.stringify(history));
  displayHistory();
}

// ---------- Reset ----------
function resetFields() {
  ["height","weight","mealInput","workoutInput"].forEach(id=>document.getElementById(id).value="");
  ["bmi-value","bmi-category","bmi-advice","diet-plan","exercise-plan"].forEach(id=>{
    document.getElementById(id).innerText = id==="bmi-value" ? "Your BMI: --" : "--";
  });
}

// ---------- Speak Result ----------
function speakResult() {
  const bmiValue = document.getElementById("bmi-value").innerText;
  const category = document.getElementById("bmi-category").innerText;
  const advice = document.getElementById("bmi-advice").innerText;
  const message = `${bmiValue}. ${category}. ${advice}`;
  const utter = new SpeechSynthesisUtterance(message);
  utter.rate = 1;
  speechSynthesis.speak(utter);
}

// ---------- Tracker ----------
function saveTracker() {
  const meals = document.getElementById("mealInput").value;
  const workout = document.getElementById("workoutInput").value;
  if (!meals && !workout) {
    alert("Write something before saving!");
    return;
  }
  const today = new Date().toLocaleDateString();
  const log = { date: today, meals, workout };

  let tracker = JSON.parse(localStorage.getItem("trackerLogs")) || [];
  tracker.unshift(log);
  localStorage.setItem("trackerLogs", JSON.stringify(tracker));
  alert("✅ Today's log saved!");
  document.getElementById("mealInput").value = "";
  document.getElementById("workoutInput").value = "";
}

// ---------- Display History ----------
function displayHistory() {
  const list = document.getElementById("historyList");
  const history = JSON.parse(localStorage.getItem("bmiHistory")) || [];
  list.innerHTML = "";
  history.slice(0,5).forEach(h => {
    const li = document.createElement("li");
    li.textContent = `${h.date} → BMI: ${h.bmi} (${h.category.replace("Health Category:","")})`;
    list.appendChild(li);
  });
}
window.onload = displayHistory;

// ---------- Theme Toggle ----------
const themeBtn = document.getElementById("themeBtn");
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  const dark = document.body.classList.contains("dark-mode");
  themeBtn.textContent = dark ? "☀️ Light Mode" : "🌙 Dark Mode";
});
// ---------- Clear History ----------
function clearHistory() {
  if (confirm("Are you sure you want to delete all BMI history?")) {
    localStorage.removeItem("bmiHistory");
    document.getElementById("historyList").innerHTML = "";
  }
}
