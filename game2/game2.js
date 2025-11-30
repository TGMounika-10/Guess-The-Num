 const img = document.getElementById("logo-img")
         const speed = 0.05;
         document.addEventListener("mousemove" , (e) =>{
            const x = ( window.innerWidth/2 - e.clientX  )*speed;
            const y = ( window.innerHeight/2 - e.clientY )*speed;
            img.style.transform = `translate(${x}px,${y}px)`; 
         }) 
        //  parallax

const div = document.getElementById("div");
      const getNum1 = document.getElementById("btn1");
      getNum1.onclick = function () {
        num1 = Math.floor(Math.random() * (50 - 10 + 1)) + 10; // between 10 - 50
        console.log(num1);
        div.style.display = "block";
      };

      var count = document.getElementById("res-txt");
      var score = 5;
      const done = document.getElementById("done");
      var result = document.getElementById("result");
      var val = document.getElementById("num1");
      done.onclick = function () {
        
        if (!val.value) {
          alert("Enter the Guessed Number");
          return;
        }

        if(val.value>50 || val.value<10) {
            alert("Enter a single digit number between 10 - 50");
            return;
        }
        
        if (num1 == val.value) {
          result.textContent = "You WON !!  Wait-a-minute to restart your Game !!!";
          result.style.color="red";
          result.style.fontWeight="bold";
          result.style.fontStyle="italic"
          // alert("You Won !!! CONGRATULATIONS");
          // window.location.reload().setTimeout(6000);
          setTimeout(function () {
            window.location.reload();
          }, 3000); // 1000 = 1sec
          // val.value = "";
        } else {
          result.textContent = " You LOSE";
          result.style.color="red";
          result.style.fontWeight="bold";
          result.style.fontStyle="italic"
          score -= 1;
          count.textContent = `Your Score is ${score}`;
          count.style.color="rgba(35, 77, 105, 1)"
          

          if (score == 0) {
            alert("Your chances are over !");
            score = 5;
            count.textContent = `Your Score is ${score}`;
            result.textContent = "";
            return;
          }
        }
      };