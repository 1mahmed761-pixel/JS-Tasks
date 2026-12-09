let marks = prompt("Entre your marks here");
let strem = prompt("Entre you stream here");
if (marks >= "90") {
    console.log("A+");
}else if(marks >= "75" && stream == "science"){
    console.log("A");
}else if(marks >= "75" && stream == "arts"){
    console.log("B");
}else if(marks >= "50"){
    console.log("C");
}else if(marks <= "50"){
    console.log("Fail");
}