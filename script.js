/* FITFORM — interactive training split, calculators and daily tracker */
(() => {
  "use strict";

  const STORE_KEY = "fitform-daily-v1";
  const $ = (id) => document.getElementById(id);

  /* ---------------- Weekly training data ---------------- */
  const WORKOUTS = {
    mon: {
      day: "MONDAY",
      title: "Push — Chest, Shoulders, Triceps",
      desc: "Pressing movements for the front of the upper body, finished with isolation work for shoulders and triceps.",
      duration: "50–60 min",
      focus: "Strength & hypertrophy",
      tip: "Keep your shoulder blades pulled back and down on presses. Control the weight down for 2–3 seconds.",
      exercises: [
        ["Barbell or dumbbell bench press", "3–4 × 6–10", "90 s", "Main compound lift"],
        ["Incline dumbbell press", "3 × 8–12", "75 s", "Upper chest"],
        ["Seated dumbbell shoulder press", "3 × 8–10", "75 s", "Overhead strength"],
        ["Cable lateral raise", "3 × 12–15", "45 s", "Side delts"],
        ["Triceps rope pushdown", "3 × 10–15", "45 s", "Arm finisher"]
      ]
    },
    tue: {
      day: "TUESDAY",
      title: "Pull — Back, Rear Delts, Biceps",
      desc: "Rowing and pulling to build a strong back, better posture, and balanced shoulder health.",
      duration: "50–60 min",
      focus: "Back strength & posture",
      tip: "Lead each rep with your elbows and squeeze your shoulder blades together at the top — don't shrug the weight.",
      exercises: [
        ["Deadlift or rack pull", "3 × 5–6", "120 s", "Posterior chain"],
        ["Lat pulldown or pull-up", "3 × 8–12", "75 s", "Back width"],
        ["Seated cable row", "3 × 10–12", "75 s", "Back thickness"],
        ["Face pull", "3 × 15–20", "45 s", "Rear delts & rotators"],
        ["Dumbbell hammer curl", "3 × 10–12", "45 s", "Biceps & forearms"]
      ]
    },
    wed: {
      day: "WEDNESDAY",
      title: "Legs — Quads, Hamstrings, Calves",
      desc: "The biggest muscle groups in the body, trained with controlled squats, hinges and single-leg work.",
      duration: "55–65 min",
      focus: "Lower-body strength",
      tip: "Brace your core before every squat and hinge. Keep your knees tracking in line with your toes.",
      exercises: [
        ["Back squat or leg press", "4 × 6–10", "120 s", "Quad & glute base"],
        ["Romanian deadlift", "3 × 8–10", "90 s", "Hamstrings & glutes"],
        ["Walking lunges", "3 × 10 each leg", "60 s", "Stability & balance"],
        ["Leg extension", "3 × 12–15", "45 s", "Quad isolation"],
        ["Standing calf raise", "4 × 12–15", "45 s", "Calves"]
      ]
    },
    thu: {
      day: "THURSDAY",
      title: "Upper — Chest, Back, Arms",
      desc: "A second upper-body day with slightly lighter loads, higher reps, and extra attention to shoulders and arms.",
      duration: "45–55 min",
      focus: "Muscular endurance & balance",
      tip: "Use a weight you can control for the full rep count. Leave 1–2 reps in reserve on most sets.",
      exercises: [
        ["Dumbbell flat press", "3 × 10–12", "75 s", "Chest"],
        ["Single-arm dumbbell row", "3 × 10–12 each", "60 s", "Back"],
        ["Incline dumbbell fly or cable fly", "3 × 12–15", "45 s", "Chest stretch"],
        ["Cable lateral raise", "3 × 12–15", "45 s", "Shoulders"],
        ["Barbell curl + overhead extension", "2–3 × 10–12", "45 s", "Arm superset"]
      ]
    },
    fri: {
      day: "FRIDAY",
      title: "Lower — Glutes, Hamstrings, Core",
      desc: "Hip-dominant strength work plus core stability to round out the week.",
      duration: "45–55 min",
      focus: "Glutes, posterior chain & core",
      tip: "Drive through your heels on hip thrusts and pause for a second at the top without arching your lower back.",
      exercises: [
        ["Hip thrust", "4 × 8–12", "90 s", "Glute strength"],
        ["Front squat or goblet squat", "3 × 8–10", "90 s", "Quads & core"],
        ["Leg curl", "3 × 12–15", "45 s", "Hamstrings"],
        ["Bulgarian split squat", "2–3 × 10 each leg", "60 s", "Single-leg strength"],
        ["Plank + dead bug", "3 rounds", "45 s", "Core stability"]
      ]
    },
    sat: {
      day: "SATURDAY",
      title: "Conditioning — Cardio & Mobility",
      desc: "Heart health, stamina and recovery. Choose an option you actually enjoy and keep the pace conversational.",
      duration: "30–45 min",
      focus: "Aerobic fitness & recovery",
      tip: "You should be able to speak in short sentences. If you're gasping, slow down and make it sustainable.",
      exercises: [
        ["Brisk walk, jog or cycling", "25–35 min", "—", "Steady zone 2 pace"],
        ["Optional 4 × 1 min faster intervals", "4 rounds", "90 s", "Only if recovered"],
        ["Hip, hamstring & thoracic mobility", "10 min", "—", "Cool-down"],
        ["Easy 7,000–10,000 daily steps", "All day", "—", "Low-intensity movement"]
      ]
    },
    sun: {
      day: "SUNDAY",
      title: "Rest — Repair & Reset",
      desc: "Muscle grows between sessions, not during them. Rest, move gently, eat your protein, and drink water.",
      duration: "Active recovery",
      focus: "Recovery & preparation",
      tip: "Prioritise 7–9 hours of sleep, a relaxed walk, and planning next week's meals and workouts.",
      exercises: [
        ["Gentle walk or stretching", "15–30 min", "—", "Keep blood flowing"],
        ["Protein across 3–4 meals", "Daily target", "—", "Support repair"],
        ["Water to pale-straw colour", "Daily goal", "—", "Stay hydrated"],
        ["Sleep 7–9 hours", "Tonight", "—", "The real anabolic window"]
      ]
    }
  };

  const tabs = Array.from(document.querySelectorAll(".day-tab"));
  const exerciseList = $("exerciseList");

  function renderWorkout(day) {
    const w = WORKOUTS[day];
    if (!w) return;
    $("workoutDay").textContent = w.day;
    $("workoutTitle").textContent = w.title;
    $("workoutDesc").textContent = w.desc;
    $("workoutDuration").textContent = w.duration;
    $("workoutFocus").textContent = w.focus;
    $("workoutTip").innerHTML = "<strong>Form cue:</strong> " + w.tip;
    exerciseList.innerHTML = "";
    w.exercises.forEach(([name, sets, rest, note]) => {
      const li = document.createElement("li");
      const main = document.createElement("div");
      const strong = document.createElement("strong");
      strong.textContent = name;
      const small = document.createElement("small");
      small.textContent = note;
      main.append(strong, small);
      const setsEl = document.createElement("span");
      setsEl.className = "sets";
      setsEl.textContent = sets;
      const restEl = document.createElement("span");
      restEl.className = "rest";
      restEl.textContent = rest === "—" ? "" : "Rest " + rest;
      li.append(main, setsEl, restEl);
      exerciseList.append(li);
    });
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => selectTab(tab));
    tab.addEventListener("keydown", (e) => {
      let next = null;
      if (e.key === "ArrowRight") next = tabs[(index + 1) % tabs.length];
      if (e.key === "ArrowLeft") next = tabs[(index - 1 + tabs.length) % tabs.length];
      if (e.key === "Home") next = tabs[0];
      if (e.key === "End") next = tabs[tabs.length - 1];
      if (next) {
        e.preventDefault();
        selectTab(next);
        next.focus();
      }
    });
  });

  function selectTab(tab) {
    tabs.forEach((t) => {
      const active = t === tab;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
    });
    $("panel-workout").setAttribute("aria-labelledby", tab.id);
    renderWorkout(tab.dataset.day);
  }

  /* ---------------- Storage & state ---------------- */
  function todayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  const memoryStore = {};
  function loadState() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (_) {
      return { ...memoryStore };
    }
  }
  function saveState(data) {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(data));
    } catch (_) {
      Object.assign(memoryStore, data);
    }
  }

  let state = loadState();
  const today = todayKey();
  if (state.date !== today) {
    state = {
      ...state,
      date: today,
      workoutDone: false,
      cardio: 0,
      protein: 0,
      water: 0
    };
    saveState(state);
  }
  state.workoutDone = !!state.workoutDone;
  state.cardio = Number(state.cardio) || 0;
  state.protein = Number(state.protein) || 0;
  state.water = Number(state.water) || 0;
  state.proteinGoal = Number(state.proteinGoal) || 126;
  state.waterGoalMl = Number(state.waterGoalMl) || 2800;

  function status(msg) {
    $("trackerStatus").textContent = msg;
  }
  function persist(msg = "Saved locally in this browser.") {
    saveState(state);
    renderTracker();
    status(msg);
  }

  /* ---------------- Protein calculator ---------------- */
  const proteinForm = $("proteinForm");
  const weightUnit = $("weightUnit");
  const activityLevel = $("activityLevel");

  function kgFromInput(value, unit) {
    const num = Number(value) || 70;
    return unit === "lb" ? num * 0.453592 : num;
  }

  function calcProtein() {
    const kg = kgFromInput($("proteinWeight").value, weightUnit.value);
    const base = Number(document.querySelector('input[name="goal"]:checked').value);
    const activity = Number(activityLevel.value);
    const adjust = activity < 1.4 ? -0.1 : activity > 1.8 ? 0.1 : 0;
    const factor = Math.min(2.4, Math.max(1.4, base + adjust));
    const target = Math.round(kg * factor);
    const low = Math.round(kg * (factor - 0.2));
    const high = Math.round(kg * (factor + 0.2));

    $("proteinResult").textContent = target;
    $("proteinRange").textContent = `${low}–${high} g`;
    state.proteinGoal = target;

    const meals = [
      ["Breakfast", 0.25],
      ["Lunch", 0.3],
      ["Dinner", 0.3],
      ["Snack", 0.15]
    ];
    const bars = $("mealBars");
    bars.innerHTML = "";
    meals.forEach(([label, share]) => {
      const grams = Math.round(target * share);
      const row = document.createElement("div");
      row.className = "meal-bar-row";
      const name = document.createElement("span");
      name.textContent = label;
      const track = document.createElement("div");
      track.className = "meal-track";
      const fill = document.createElement("i");
      fill.style.width = `${Math.round(share * 100 * 2.6)}%`;
      track.append(fill);
      const val = document.createElement("strong");
      val.textContent = `${grams} g`;
      row.append(name, track, val);
      bars.append(row);
    });
    renderTracker();
  }

  proteinForm.addEventListener("submit", (e) => {
    e.preventDefault();
    calcProtein();
    persist(`Protein target updated to ${state.proteinGoal} g per day.`);
  });
  proteinForm.addEventListener("change", () => {
    calcProtein();
    saveState(state);
    renderTracker();
  });
  proteinForm.addEventListener("input", () => {
    calcProtein();
    renderTracker();
  });

  /* ---------------- Water calculator ---------------- */
  const waterForm = $("waterForm");

  function calcWater() {
    const kg = kgFromInput($("waterWeight").value, $("waterUnit").value);
    const baseL = kg * 0.035;
    const exerciseL = Number($("waterExercise").value);
    const climateL = Number($("waterClimate").value);
    const totalL = Math.round((baseL + exerciseL + climateL) * 10) / 10;
    const parts = [`${baseL.toFixed(2)} L base`];
    if (exerciseL) parts.push(`+ ${exerciseL.toFixed(2)} L training`);
    if (climateL) parts.push(`+ ${climateL.toFixed(2)} L conditions`);
    $("waterGoal").textContent = totalL.toFixed(1);
    $("waterBreakdown").textContent = parts.join(" ");
    state.waterGoalMl = Math.round(totalL * 1000);
    renderTracker();
  }

  waterForm.addEventListener("submit", (e) => {
    e.preventDefault();
    calcWater();
    persist(`Water goal updated to ${(state.waterGoalMl / 1000).toFixed(1)} L per day.`);
  });
  waterForm.addEventListener("change", () => {
    calcWater();
    saveState(state);
    renderTracker();
  });
  waterForm.addEventListener("input", () => {
    calcWater();
    renderTracker();
  });

  /* ---------------- Daily tracker ---------------- */
  function pct(value, goal) {
    return Math.min(100, Math.round((value / Math.max(1, goal)) * 100));
  }

  function renderTracker() {
    const d = new Date();
    $("todayDate").textContent = d.toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" });
    $("year").textContent = d.getFullYear();

    $("workoutDone").checked = state.workoutDone;
    $("cardioValue").textContent = `${state.cardio} min`;

    const workoutRatio = Math.min(1, ((state.workoutDone ? 30 : 0) + state.cardio) / 45);
    const proteinRatio = Math.min(1, state.protein / state.proteinGoal);
    const waterRatio = Math.min(1, state.water / state.waterGoalMl);

    $("workoutFill").style.width = `${Math.round(workoutRatio * 100)}%`;
    $("workoutFoot").textContent = `${Math.min(45, (state.workoutDone ? 30 : 0) + state.cardio)} / 45 min movement goal`;

    $("proteinLogged").textContent = `${state.protein} g`;
    $("proteinGoalTracker").textContent = `${state.proteinGoal} g`;
    $("proteinFill").style.width = `${Math.round(proteinRatio * 100)}%`;

    $("waterLogged").textContent = `${state.water} ml`;
    $("waterGoalTracker").textContent = `${(state.waterGoalMl / 1000).toFixed(1)} L`;
    $("waterFill").style.width = `${Math.round(waterRatio * 100)}%`;

    const score = Math.round(((workoutRatio + proteinRatio + waterRatio) / 3) * 100);
    $("dailyScore").textContent = `${score}%`;
    $("scoreFill").style.width = `${score}%`;
  }

  $("workoutDone").addEventListener("change", (e) => {
    state.workoutDone = e.target.checked;
    persist(state.workoutDone ? "Nice work — session logged." : "Workout unchecked.");
  });

  document.querySelectorAll("[data-step='cardio']").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.cardio = Math.max(0, Math.min(300, state.cardio + Number(btn.dataset.amount)));
      persist();
    });
  });

  document.querySelectorAll("[data-protein]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.protein += Number(btn.dataset.protein);
      persist(`Added ${btn.dataset.protein} g of protein.`);
    });
  });

  document.querySelectorAll("[data-water]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.water += Number(btn.dataset.water);
      persist(`Added ${btn.dataset.water} ml of water.`);
    });
  });

  function addCustom(input, field, label) {
    const amount = Math.round(Number(input.value));
    if (!amount || amount <= 0) {
      input.focus();
      return;
    }
    const cap = field === "water" ? 3000 : 200;
    state[field] += Math.min(amount, cap);
    input.value = "";
    persist(`Added ${Math.min(amount, cap)} ${label}.`);
  }

  $("addCustomProtein").addEventListener("click", () => addCustom($("customProtein"), "protein", "g of protein"));
  $("addCustomWater").addEventListener("click", () => addCustom($("customWater"), "water", "ml of water"));
  [$("customProtein"), $("customWater")].forEach((input) => {
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        input === $("customProtein") ? $("addCustomProtein").click() : $("addCustomWater").click();
      }
    });
  });

  $("resetDay").addEventListener("click", () => {
    state.workoutDone = false;
    state.cardio = 0;
    state.protein = 0;
    state.water = 0;
    persist("Today's log cleared. Ready for a fresh start.");
  });

  /* ---------------- Mobile navigation ---------------- */
  const navToggle = $("navToggle");
  const primaryNav = $("primaryNav");
  function closeNav() {
    primaryNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
  }
  navToggle.addEventListener("click", () => {
    const open = primaryNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  primaryNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeNav));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeNav();
  });

  /* ---------------- Init ---------------- */
  // Restore calculator inputs if previously saved
  if (state.calc) {
    const c = state.calc;
    if (c.pWeight) $("proteinWeight").value = c.pWeight;
    if (c.pUnit) weightUnit.value = c.pUnit;
    if (c.activity) activityLevel.value = c.activity;
    if (c.goal) {
      const radio = document.querySelector(`input[name="goal"][value="${c.goal}"]`);
      if (radio) radio.checked = true;
    }
    if (c.wWeight) $("waterWeight").value = c.wWeight;
    if (c.wUnit) $("waterUnit").value = c.wUnit;
    if (c.exercise !== undefined) $("waterExercise").value = c.exercise;
    if (c.climate !== undefined) $("waterClimate").value = c.climate;
  }

  function rememberCalc() {
    state.calc = {
      pWeight: $("proteinWeight").value,
      pUnit: weightUnit.value,
      activity: activityLevel.value,
      goal: document.querySelector('input[name="goal"]:checked').value,
      wWeight: $("waterWeight").value,
      wUnit: $("waterUnit").value,
      exercise: $("waterExercise").value,
      climate: $("waterClimate").value
    };
    saveState(state);
  }
  [proteinForm, waterForm].forEach((form) => form.addEventListener("change", rememberCalc));
  [proteinForm, waterForm].forEach((form) => form.addEventListener("submit", rememberCalc));

  selectTab(tabs[0]);
  calcProtein();
  calcWater();
  renderTracker();
})();
