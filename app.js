var firebaseConfig = {
    apiKey: "AIzaSyDseYhq6jIKHaO0pBSExCapQNvfL8qjV5c",
    authDomain: "newsletter-c9ade.firebaseapp.com",
    databaseURL: "https://newsletter-c9ade.firebaseio.com",
    projectId: "newsletter-c9ade",
    storageBucket: "newsletter-c9ade.appspot.com",
    messagingSenderId: "220010581143",
    appId: "1:220010581143:web:887cebbc6a0f58a03c2dd2",
    measurementId: "G-BZSRXF8GDY"
};
// Initialize Firebase
firebase.initializeApp(firebaseConfig);

var firestore = firebase.firestore();

var inputemail = document.getElementById("email");
const submitBtn = document.querySelector("#submit");

const db = firestore.collection("collectedMails");

submitBtn.addEventListener('click', function() {
    let useremail = inputemail.value;
    db.doc().set({
        email: useremail,
    }).then(function() {
        console.log("Email added.");
    }).catch(function(error) {
        console.log(error);
    });
})