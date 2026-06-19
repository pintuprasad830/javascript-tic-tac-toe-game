let boxes = document.querySelectorAll(".cell");
let result = document.getElementById("result");

let player = "X";

boxes.forEach(function(box){

    box.addEventListener("click", function(){

        if(box.innerHTML === ""){

            box.innerHTML = player;

            checkWinner();

            if(player === "X"){
                player = "O";
            }else{
                player = "X";
            }

        }

    });

});

function checkWinner(){

    // Row 1
    if(boxes[0].innerHTML === boxes[1].innerHTML &&
       boxes[1].innerHTML === boxes[2].innerHTML &&
       boxes[0].innerHTML !== ""){
        result.innerHTML = boxes[0].innerHTML + " Wins";
    }

    // Row 2
    if(boxes[3].innerHTML === boxes[4].innerHTML &&
       boxes[4].innerHTML === boxes[5].innerHTML &&
       boxes[3].innerHTML !== ""){
        result.innerHTML = boxes[3].innerHTML + " Wins";
    }

    // Row 3
    if(boxes[6].innerHTML === boxes[7].innerHTML &&
       boxes[7].innerHTML === boxes[8].innerHTML &&
       boxes[6].innerHTML !== ""){
        result.innerHTML = boxes[6].innerHTML + " Wins";
    }

    // Column 1
    if(boxes[0].innerHTML === boxes[3].innerHTML &&
       boxes[3].innerHTML === boxes[6].innerHTML &&
       boxes[0].innerHTML !== ""){
        result.innerHTML = boxes[0].innerHTML + " Wins";
    }

    // Column 2
    if(boxes[1].innerHTML === boxes[4].innerHTML &&
       boxes[4].innerHTML === boxes[7].innerHTML &&
       boxes[1].innerHTML !== ""){
        result.innerHTML = boxes[1].innerHTML + " Wins";
    }

    // Column 3
    if(boxes[2].innerHTML === boxes[5].innerHTML &&
       boxes[5].innerHTML === boxes[8].innerHTML &&
       boxes[2].innerHTML !== ""){
        result.innerHTML = boxes[2].innerHTML + " Wins";
    }

    // Diagonal 1
    if(boxes[0].innerHTML === boxes[4].innerHTML &&
       boxes[4].innerHTML === boxes[8].innerHTML &&
       boxes[0].innerHTML !== ""){
        result.innerHTML = boxes[0].innerHTML + " Wins";
    }

    // Diagonal 2
    if(boxes[2].innerHTML === boxes[4].innerHTML &&
       boxes[4].innerHTML === boxes[6].innerHTML &&
       boxes[2].innerHTML !== ""){
        result.innerHTML = boxes[2].innerHTML + " Wins";
    }

}

function restartGame(){

    boxes.forEach(function(box){
        box.innerHTML = "";
    });

    result.innerHTML = "";

    player = "X";

}