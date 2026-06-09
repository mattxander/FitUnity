document.addEventListener("DOMContentLoaded", () => {
  
  const closeBtn = document.getElementById("closeBtn");
  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      window.history.back();
    });
  }

  const workoutData = {
    "basic push ups": {
      title: "Basic Push Ups",
      image: "../../assets/images/push up.jpg" 
    },
    "basic sit up": {
      title: "Basic Sit Up",
      image: "../../assets/images/sit up.jpg"
    },
    "knee raises": {
      title: "Knee Raises",
      image: "../../assets/images/knee raises.jpg"
    },
    "plank": {
      title: "Plank",
      image: "../../assets/images/plank.jpg"
    },
    "squat": {
      title: "Squat",
      image: "../../assets/images/squat.jpeg"
    },
    "basic pull up":{
      title: "Basic Pull Up",
      image: "../../assets/images/pull-up.jpeg"
    },
    "diamond push ups":{
      title: "Diamond Push Ups",
      image: "../../assets/images/diamond.png"
    },
    "bulgarian split squats":{
      title: "Bulgarian Split Squat",
      image: "../../assets/images/bulgarian.jpeg"
    },
    "muscle ups":{
      title: "Muscle Ups",
      image: "../../assets/images/muscle-ups.jpeg"
    },
    "pistol squats":{
      title: "Pistol Squat",
      image: "../../assets/images/pistol.jpg"
    },
    "handstand push ups":{
      title: "Handstand Push Ups",
      image: "../../assets/images/handstand.jpg"
    },
  };
  
  const urlParams = new URLSearchParams(window.location.search);
  const workoutQuery = urlParams.get("workout") || urlParams.get("id");

  const titleElement = document.querySelector(".workout-title");
  const imageElement = document.querySelector(".video-thumbnail");

  if (workoutQuery) {
    const safeQuery = workoutQuery.toLowerCase().trim();
    
    if (workoutData[safeQuery]) {
      if (titleElement) titleElement.textContent = workoutData[safeQuery].title;
      if (imageElement) imageElement.src = workoutData[safeQuery].image;
    } else {
      if (titleElement) titleElement.textContent = workoutQuery;
    }
  }

});