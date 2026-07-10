/* ==========================
   Automatic Date
========================== */


function displayCurrentDate(){


    const dateElement =
    document.getElementById("todayDate");



    if(!dateElement) return;



    const today = new Date();



    const options = {

        weekday:"long",
        year:"numeric",
        month:"long",
        day:"numeric"

    };



    dateElement.innerHTML =
    today.toLocaleDateString(
        "en-US",
        options
    );


}