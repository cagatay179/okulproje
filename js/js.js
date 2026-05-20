function az(){
    var item = document.getElementsByClassName("rps");
    for (var i= 0; i < item.length;i++){
        var text = item[i].innerText;
        if(text.includes("460 RP") || text.includes("1000 RP")){
            item[i].style.display = "block";
        }
        else{
            item[i].style.display = "none";
        }
    }
}
function cok(){
    var item = document.getElementsByClassName("rps");
    for (var i= 0; i < item.length;i++){
        var text = item[i].innerText;
        if(text.includes("3000 RP") || text.includes("5000 RP")){
            item[i].style.display = "block";
        }
        else{
            item[i].style.display = "none";
        }
    }
}
function hepsi(){
    var item = document.getElementsByClassName("rps");
    
    for(var i=0;i<item.length;i++){
        item[i].style.display = "block";
    }
}