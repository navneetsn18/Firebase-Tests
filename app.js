var firebaseConfig = {
    apiKey: "AIzaSyDseYhq6jIKHaO0pBSExCapQNvfL8qjV5c",
    authDomain: "newsletter-c9ade.firebaseapp.com",
    databaseURL: "https://newsletter-c9ade.firebaseio.com/",
    projectId: "newsletter-c9ade",
    storageBucket: "newsletter-c9ade.appspot.com",
    messagingSenderId: "220010581143",
    appId: "1:220010581143:web:887cebbc6a0f58a03c2dd2",
    measurementId: "G-BZSRXF8GDY"
};
// Initialize Firebase
firebase.initializeApp(firebaseConfig);

var firebaseRef = firebase.database().ref();

var inputemail = document.getElementById("email1");
const submitBtn = document.querySelector("#submit1");

submitBtn.addEventListener('click', function() {
    let useremail = inputemail.value;
    firebaseRef.push().set(useremail);

})


var firestore = firebase.firestore();

var inputemail2 = document.getElementById("email2");
const submitBtn2 = document.querySelector("#submit2");

const db = firestore.collection("collectedMails");

submitBtn2.addEventListener('click', function() {
    let useremail2 = inputemail2.value;
    db.doc().set({
        email: useremail2,
    }).then(function() {
        console.log("Email added.");
    }).catch(function(error) {
        console.log(error);
    });
})