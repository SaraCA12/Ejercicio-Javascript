const prompt = require('prompt-sync')();

let player1= prompt("Introduce Name of Player 1: ")
let player2= prompt("Introduce Name of Player 2: ")

function game(){

    //Counters for points (Game)
    let cont1= 0
    let cont2= 0

    //Counters for games (Set)
    let contset1=0
    let contset2=0

    //Counters for sets (Match)
    let contmatch1=0
    let contmatch2=0

    // Counter for titles
    let nroset= 1
    let nrogame= 1

    let punto2= ""    

    while (true){
        
        //1. Point counters

        //1.1 Ask who made the point
        console.log("\nSet " + nroset)
        while (true){
            let punto= prompt("Which player won the point (p1/p2)?: ").toLowerCase()
            if (punto==="p1" || punto==="p2"){
                punto2= punto
                break
            } else{
                console.log("That option is invalid")
            }
        }

        // 1.2 count points of every player
        if (punto2==="p1"){
            cont1++;

        } else if(punto2==="p2"){
            cont2++;
        }

        // 1.3 Current Score visualization
        console.log("\nScore\n---------")
        console.log("Set " + nroset)
        console.log("Game " + nrogame +"\n")        
        
        function point(a){
            if (a==0){
                return 0;
            } else if (a===1){
                return 15;
            } else if (a===2){
                return 30;
            } else if (a===3){
                return 40;
            }}
        
        
        if (cont1<4 && cont2<4){
            console.log(player1+": "+ point(cont1) + "\n" + player2 +": "+ point(cont2))
        }
        
        console.log("")


        //1.4 verify game winner
        if (cont1>=4 || cont2>=4){
            resta= cont1-cont2;
            if (resta >=2){
                console.log("Game winner: " + player1)
                cont1=0
                cont2=0
                contset1++;  // count games 
                nrogame++;  // count the game number

            }else if( resta<=-2){
                console.log("Game winner: " + player2)
                cont1=0
                cont2=0
                contset2++;
                nrogame++;
            } 
            else if(resta===0){
                console.log("Deuce")
            } else if(resta===1){
                console.log("Player " + player1+ " is in advantage")
            } else if(resta===-1){
                console.log("Player " + player2+ " is in advantage")
            }


        }

        // 2. Verify who won the set
        if (contset1==6){
            console.log("\nPlayer 1: " +player1+ " won the set\n")
            contmatch1++;
            contset1=0
            contset2=0
            nrogame=1
            nroset++;
            console.log("Score Sets\n---------------- \n"+ player1+": "+ contmatch1 + "\n" + player2 +": "+ contmatch2)
        } else if (contset2==6){
            console.log("\nPlayer 2: " +player2+ " won the set\n")
            contmatch2++;
            contset1=0
            contset2=0
            nrogame=1
            nroset++;
            console.log("Score Sets\n---------------- \n"+ player1+": "+ contmatch1 + "\n" + player2 +": "+ contmatch2)
        }

        //3. Verify who wins the match
        if (contmatch1==5){
            console.log("\nPlayer 1: "+player1+ " wins the Match!!")
            console.log("-------------------------- \n"+ player1+": "+ contmatch1 + "\n" + player2 +": "+ contmatch2)
        } else if (contmatch2==5){
            console.log("\nPlayer 2: "+player2+ " wins the Match!!")
            console.log("-------------------------- \n"+ player1+": "+ contmatch1 + "\n" + player2 +": "+ contmatch2)
        }

        // End the program if there is a winner
        if (contmatch1===5 || contmatch2===5){
            console.log("\nFelicidades")
            break
        }
    }
}

game()
