// // Import the functions you need from the SDKs you need
// import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
// import {
//   getDatabase,
//   ref,
//   push,
// } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-database.js";
// import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-analytics.js";

//   const firebaseConfig = {
//     apiKey: "AIzaSyBI4AgARjhe94KxineTjlqMO1JQFQhTd-U",
//     authDomain: "feedback-form-17724.firebaseapp.com",
//     databaseURL: "https://feedback-form-17724-default-rtdb.firebaseio.com",
//     projectId: "feedback-form-17724",
//     storageBucket: "feedback-form-17724.firebasestorage.app",
//     messagingSenderId: "262927197628",
//     appId: "1:262927197628:web:84e9bcc53c485d403c77b9",
//     measurementId: "G-073N19BCFW"
//   };


// // Initialize Firebase
// const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);
// const db = getDatabase(app);
// const FeedBackForm = document.getElementById("FeedBackForm");
// FeedBackForm.addEventListener("submit", (e) => {
//   e.preventDefault();
//   const name = document.getElementById("name").value;
//   const fName = document.getElementById("fname").value;
//   const gender = document.getElementById("gender").value;
//   const date = document.getElementById("date").value;
//   const email = document.getElementById("email").value;
//   const rating = document.getElementById("rating").value;
//   const message = document.getElementById("message").value;

//   push(ref(db, "Feedback"), {
//     name,
//     fName,
//     gender1,
//     gender2,
//     date,
//     email,
//     rating,
//     message,
//   })
//     .then(() => {
//       Swal.fire({
//         title: "Form Submited Successfully",
//         text: "Thanks for your feedback ❤",
//         icon: "success",
//       });
//       FeedBackForm.reset();
//     })
//     .catch((error) => {
//       Swal.fire(
//         {
//           icon: "error",
//           title: "Oops...",
//           text: "Something went wrong!",
//         },
//         error.message
//       );
//     });
// });
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
import {
  getDatabase,
  ref,
  push,
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyBI4AgARjhe94KxineTjlqMO1JQFQhTd-U",
  authDomain: "feedback-form-17724.firebaseapp.com",
  databaseURL: "https://feedback-form-17724-default-rtdb.firebaseio.com",
  projectId: "feedback-form-17724",
  storageBucket: "feedback-form-17724.firebasestorage.app",
  messagingSenderId: "262927197628",
  appId: "1:262927197628:web:84e9bcc53c485d403c77b9"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

const FeedBackForm = document.getElementById("FeedBackForm");

FeedBackForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const fName = document.getElementById("fname").value;
  const date = document.getElementById("date").value;
  const email = document.getElementById("email").value;
  const rating = document.getElementById("rating").value;
  const message = document.getElementById("message").value;

  // ✅ Correct way to get selected gender
  const gender = document.querySelector('input[name="gender"]:checked')?.value || "Not Selected";

  push(ref(db, "Feedback"), {
    name,
    fName,
    gender,
    date,
    email,
    rating,
    message
  })
  .then(() => {
    Swal.fire({
      title: "Form Submitted Successfully ✅",
      text: "Thanks for your feedback ❤",
      icon: "success"
    });
    FeedBackForm.reset();
  })
  .catch((error) => {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: error.message
    });
  });
});
