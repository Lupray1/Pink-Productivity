/* ==========================
   Progress System
========================== */


function updateProgress(tasks){


    const progress =
    document.getElementById("progress");


    const progressText =
    document.getElementById("progressText");



    if(!progress || !progressText)
    return;



    if(tasks.length === 0){


        progress.style.width="0%";

        progressText.innerHTML="0%";


        return;

    }



    const completed =
    tasks.filter(
        task=>task.completed
    ).length;



    const percentage =
    Math.round(
        (completed / tasks.length) * 100
    );



    progress.style.width =
    percentage + "%";



    progressText.innerHTML =
    percentage + "%";


}