// Membership data
const memberships = [
  { name: "Basic Plan", duration: "1 Month", price: "$20" },
  { name: "Standard Plan", duration: "3 Months", price: "$50" },
  { name: "Premium Plan", duration: "6 Months", price: "$90" }
];
let selectedPlan = null;

// Render memberships
function renderMemberships(){
  const container=document.getElementById("membershipList");
  container.innerHTML="";
  memberships.forEach(plan=>{
    const card=document.createElement("div");
    card.classList.add("membership-card");
    card.innerHTML=`
      <h3>${plan.name}</h3>
      <p>Duration: ${plan.duration}</p>
      <p>Price: ${plan.price}</p>
      <button onclick="startPayment('${plan.name}')">Apply</button>
    `;
    container.appendChild(card);
  });
}
renderMemberships();

// Section switching
function showSection(id){
  document.querySelectorAll(".section").forEach(sec => sec.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

// Payment
function startPayment(planName){
  const user=localStorage.getItem("loggedInUser");
  if(!user){ alert("Please login first!"); openModal(); return; }
  selectedPlan=planName;
  showSection("payment");
}
document.getElementById("paymentForm").addEventListener("submit",function(e){
  e.preventDefault();
  const user=localStorage.getItem("loggedInUser");
  if(user && selectedPlan){
    localStorage.setItem(user+"_membership",selectedPlan);
    alert("Payment successful! You applied for "+selectedPlan);
    showSection("home");
  }
});

// Diet & Workout Plan Suggestion
document.getElementById("userDetailsForm").addEventListener("submit",function(e){
  e.preventDefault();
  const age=parseInt(document.getElementById("age").value);
  const weight=parseInt(document.getElementById("weight").value);
  const height=parseInt(document.getElementById("height").value);
  const goal=document.getElementById("goal").value;

  let diet="", workout="";
  if(goal==="weight_loss"){ diet="Low-carb diet with high protein, avoid sugar."; workout="Cardio 30 min/day + light strength training."; }
  else if(goal==="muscle_gain"){ diet="High protein, moderate carbs, frequent meals."; workout="Heavy weight lifting 5x/week + progressive overload."; }
  else if(goal==="endurance"){ diet="Balanced diet, more complex carbs for stamina."; workout="Running, cycling, HIIT 4x/week."; }

  document.getElementById("dietPlan").innerHTML=`<h4>Diet Plan:</h4><p>${diet}</p>`;
  document.getElementById("workoutPlan").innerHTML=`<h4>Workout Plan:</h4><p>${workout}</p>`;
  document.getElementById("suggestedPlan").style.display="block";
  showSection("plan");
});

// Modal Auth
const modal=document.getElementById("loginModal");
function openModal(){ modal.style.display="flex"; }
function closeModal(){ modal.style.display="none"; document.getElementById("loginError").style.display="none"; }
window.onclick=e=>{if(e.target==modal) closeModal();};

function switchToRegister(){
  document.getElementById("modalTitle").innerText="Register";
  document.getElementById("authBtn").setAttribute("onclick","register()");
  document.getElementById("authBtn").innerText="Register";
  document.getElementById("toggleAuth").innerHTML=`Already have account? <a href="#" onclick="switchToLogin()">Login</a>`;
}
function switchToLogin(){
  document.getElementById("modalTitle").innerText="Login";
  document.getElementById("authBtn").setAttribute("onclick","login()");
  document.getElementById("authBtn").innerText="Login";
  document.getElementById("toggleAuth").innerHTML=`Don't have account? <a href="#" onclick="switchToRegister()">Register</a>`;
}

// Register
function register(){
  const user=document.getElementById("username").value;
  const pass=document.getElementById("password").value;
  if(!user||!pass){ alert("Fill all fields"); return; }
  if(localStorage.getItem(user)){ alert("User exists!"); return; }
  localStorage.setItem(user,pass);
  alert("Registered! Please login."); switchToLogin();
}

// Login
function login(){
  const user=document.getElementById("username").value;
  const pass=document.getElementById("password").value;
  const error=document.getElementById("loginError");
  const stored=localStorage.getItem(user);
  if(stored && stored===pass){
    localStorage.setItem("loggedInUser",user);
    closeModal(); updateUI();
  } else {
    error.innerText="Invalid username or password"; error.style.display="block";
  }
}

// Logout
function logout(){
  localStorage.removeItem("loggedInUser"); updateUI();
}

// Update UI
function updateUI(){
  const user=localStorage.getItem("loggedInUser");
  document.getElementById("loginBtn").style.display=user?"none":"block";
  document.getElementById("logoutBtn").style.display=user?"block":"none";
}
updateUI();
