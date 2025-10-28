// Exercise Data (6 days per week, 8 weeks)
const weeks = {
    1:{1:["Band Chest Press","Incline Push-ups","Band Squats","Chair Glute Bridge","Hand Gripper"],2:["Band Rows","Reverse Flies","Band Lunges","Plank","Hand Gripper"],3:["Band Shoulder Press","Push-ups","Chair Step-ups","Leg Raises","Hand Gripper"],4:["Band Chest Press","Incline Push-ups","Band Squats","Chair Glute Bridge","Hand Gripper"],5:["Band Rows","Reverse Flies","Band Lunges","Plank","Hand Gripper"],6:["Band Shoulder Press","Push-ups","Chair Step-ups","Leg Raises","Hand Gripper"]},
    2:{1:["Band Chest Press","Incline Push-ups","Band Squats","Chair Glute Bridge","Hand Gripper"],2:["Band Rows","Reverse Flies","Band Lunges","Plank","Hand Gripper"],3:["Band Shoulder Press","Push-ups","Chair Step-ups","Leg Raises","Hand Gripper"],4:["Band Chest Press","Incline Push-ups","Band Squats","Chair Glute Bridge","Hand Gripper"],5:["Band Rows","Reverse Flies","Band Lunges","Plank","Hand Gripper"],6:["Band Shoulder Press","Push-ups","Chair Step-ups","Leg Raises","Hand Gripper"]},
    3:{1:["Band Chest Press","Incline Push-ups","Band Squats","Chair Glute Bridge","Hand Gripper"],2:["Band Rows","Reverse Flies","Band Lunges","Plank","Hand Gripper"],3:["Band Shoulder Press","Push-ups","Chair Step-ups","Leg Raises","Hand Gripper"],4:["Band Chest Press","Incline Push-ups","Band Squats","Chair Glute Bridge","Hand Gripper"],5:["Band Rows","Reverse Flies","Band Lunges","Plank","Hand Gripper"],6:["Band Shoulder Press","Push-ups","Chair Step-ups","Leg Raises","Hand Gripper"]},
    4:{1:["Band Chest Press","Incline Push-ups","Band Squats","Chair Glute Bridge","Hand Gripper"],2:["Band Rows","Reverse Flies","Band Lunges","Plank","Hand Gripper"],3:["Band Shoulder Press","Push-ups","Chair Step-ups","Leg Raises","Hand Gripper"],4:["Band Chest Press","Incline Push-ups","Band Squats","Chair Glute Bridge","Hand Gripper"],5:["Band Rows","Reverse Flies","Band Lunges","Plank","Hand Gripper"],6:["Band Shoulder Press","Push-ups","Chair Step-ups","Leg Raises","Hand Gripper"]},
    5:{1:["Band Chest Press","Incline Push-ups","Band Squats","Chair Glute Bridge","Hand Gripper"],2:["Band Rows","Reverse Flies","Band Lunges","Plank","Hand Gripper"],3:["Band Shoulder Press","Push-ups","Chair Step-ups","Leg Raises","Hand Gripper"],4:["Band Chest Press","Incline Push-ups","Band Squats","Chair Glute Bridge","Hand Gripper"],5:["Band Rows","Reverse Flies","Band Lunges","Plank","Hand Gripper"],6:["Band Shoulder Press","Push-ups","Chair Step-ups","Leg Raises","Hand Gripper"]},
    6:{1:["Band Chest Press","Incline Push-ups","Band Squats","Chair Glute Bridge","Hand Gripper"],2:["Band Rows","Reverse Flies","Band Lunges","Plank","Hand Gripper"],3:["Band Shoulder Press","Push-ups","Chair Step-ups","Leg Raises","Hand Gripper"],4:["Band Chest Press","Incline Push-ups","Band Squats","Chair Glute Bridge","Hand Gripper"],5:["Band Rows","Reverse Flies","Band Lunges","Plank","Hand Gripper"],6:["Band Shoulder Press","Push-ups","Chair Step-ups","Leg Raises","Hand Gripper"]},
    7:{1:["Band Chest Press","Incline Push-ups","Band Squats","Chair Glute Bridge","Hand Gripper"],2:["Band Rows","Reverse Flies","Band Lunges","Plank","Hand Gripper"],3:["Band Shoulder Press","Push-ups","Chair Step-ups","Leg Raises","Hand Gripper"],4:["Band Chest Press","Incline Push-ups","Band Squats","Chair Glute Bridge","Hand Gripper"],5:["Band Rows","Reverse Flies","Band Lunges","Plank","Hand Gripper"],6:["Band Shoulder Press","Push-ups","Chair Step-ups","Leg Raises","Hand Gripper"]},
    8:{1:["Band Chest Press","Incline Push-ups","Band Squats","Chair Glute Bridge","Hand Gripper"],2:["Band Rows","Reverse Flies","Band Lunges","Plank","Hand Gripper"],3:["Band Shoulder Press","Push-ups","Chair Step-ups","Leg Raises","Hand Gripper"],4:["Band Chest Press","Incline Push-ups","Band Squats","Chair Glute Bridge","Hand Gripper"],5:["Band Rows","Reverse Flies","Band Lunges","Plank","Hand Gripper"],6:["Band Shoulder Press","Push-ups","Chair Step-ups","Leg Raises","Hand Gripper"]}
  };
  
  const weekSelect = document.getElementById("weekSelect");
  const daySelect = document.getElementById("daySelect");
  const container = document.getElementById("exerciseContainer");
  
  // Populate week/day selectors
  for(let w=1; w<=8; w++){ let opt=document.createElement("option"); opt.value=w; opt.text="Week "+w; weekSelect.add(opt); }
  for(let d=1; d<=6; d++){ let opt=document.createElement("option"); opt.value=d; opt.text="Day "+d; daySelect.add(opt); }
  
  // Load saved state
  let savedProgress = JSON.parse(localStorage.getItem("exerciseProgress"))||{};
  
  // Render exercises
  function renderExercises(){
    container.innerHTML="";
    let week = weekSelect.value;
    let day = daySelect.value;
    let exercises = weeks[week] && weeks[week][day] ? weeks[week][day] : ["Rest Day!"];
    
    exercises.forEach((ex,i)=>{
      let card = document.createElement("div");
      card.className="exercise-card";
      if(savedProgress[week] && savedProgress[week][day] && savedProgress[week][day].includes(i)) card.classList.add("done");
      
      card.innerHTML=`<h4>${ex}</h4>
      Sets: <input type="number" min=1 value=4> Reps: <input type="number" min=1 value=12>
      <button class="button">Mark Done</button>`;
      
      card.querySelector("button").onclick = ()=>{
        card.classList.toggle("done");
        if(!savedProgress[week]) savedProgress[week]={};
        if(!savedProgress[week][day]) savedProgress[week][day]=[];
        let index = savedProgress[week][day].indexOf(i);
        if(card.classList.contains("done") && index===-1) savedProgress[week][day].push(i);
        if(!card.classList.contains("done") && index>-1) savedProgress[week][day].splice(index,1);
        localStorage.setItem("exerciseProgress", JSON.stringify(savedProgress));
      }
      
      container.appendChild(card);
    });
  }
  
  weekSelect.onchange = renderExercises;
  daySelect.onchange = renderExercises;
  renderExercises();
  
  // Navigation
  function showSection(section){
    document.getElementById("workouts").style.display="none";
    document.getElementById("nutrition").style.display="none";
    document.getElementById("progress").style.display="none";
    document.getElementById(section).style.display="block";
  }
  
  // Nutrition Tracker
  const meals = ["Breakfast","Lunch","Snack","Dinner"];
  function renderNutrition(){
    const nutritionContainer = document.getElementById("nutritionContainer");
    nutritionContainer.innerHTML="";
    meals.forEach(meal=>{
      let card = document.createElement("div");
      card.className="nutrition-card";
      card.innerHTML=`<h4>${meal}</h4>
        Calories: <input type="number" id="${meal}-cal" value=0> 
        Protein: <input type="number" id="${meal}-protein" value=0>g 
        Carbs: <input type="number" id="${meal}-carbs" value=0>g 
        Fats: <input type="number" id="${meal}-fats" value=0>g`;
      nutritionContainer.appendChild(card);
    });
    loadNutrition();
  }
  function saveNutrition(){
    let data={};
    meals.forEach(meal=>{
      data[meal]={
        calories:document.getElementById(`${meal}-cal`).value,
        protein:document.getElementById(`${meal}-protein`).value,
        carbs:document.getElementById(`${meal}-carbs`).value,
        fats:document.getElementById(`${meal}-fats`).value
      }
    });
    localStorage.setItem("nutritionData",JSON.stringify(data));
    alert("Nutrition saved!");
  }
  function loadNutrition(){
    let data=JSON.parse(localStorage.getItem("nutritionData"))||{};
    meals.forEach(meal=>{
      if(data[meal]){
        document.getElementById(`${meal}-cal`).value=data[meal].calories;
        document.getElementById(`${meal}-protein`).value=data[meal].protein;
        document.getElementById(`${meal}-carbs`).value=data[meal].carbs;
        document.getElementById(`${meal}-fats`).value=data[meal].fats;
      }
    });
  }
  renderNutrition();
  
  // Progress Tracker
  function saveProgress(){
    const weight=document.getElementById("weightInput").value;
    const waist=document.getElementById("waistInput").value;
    const notes=document.getElementById("notesInput").value;
    let log=JSON.parse(localStorage.getItem("progressLog"))||[];
    log.push({date:new Date().toLocaleDateString(),weight,waist,notes});
    localStorage.setItem("progressLog",JSON.stringify(log));
    renderProgress();
  }
  function renderProgress(){
    const log=JSON.parse(localStorage.getItem("progressLog"))||[];
    const container=document.getElementById("progressLog");
    container.innerHTML="<h3>Progress Log</h3>";
    log.forEach(entry=>{
      let div=document.createElement("div");
      div.className="exercise-card";
      div.innerHTML=`<strong>${entry.date}</strong> - Weight: ${entry.weight}kg, Waist: ${entry.waist}cm, Notes: ${entry.notes}`;
      container.appendChild(div);
    });
  }
  renderProgress();
  