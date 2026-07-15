function showPage(pageID){

    let pages = document.querySelectorAll(".page");


    pages.forEach(page=>{

        page.classList.remove("active");

    });


    let selected = document.getElementById(pageID);


    selected.classList.add("active");

}