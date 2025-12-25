let values = ["🍎","🍕","🍨","🍭","🥑","🌼","🌷","🍇","🥦","🥥"];

let fullValues = [...values, ...values,...values];
fullValues.sort(()=> 0.5 - Math.random());
console.log(fullValues);

let  box = document.querySelector(".box");
let  score = document.querySelector("#score");

fullValues.forEach((elem)=>{
    let card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML+=`
    <div class="card-inner">
        <div class="card-front"></div>
        <div class="card-back">${elem}</div>
       </div>`;
    card.addEventListener("click",(e)=> handleFlip(card, elem));
    box.appendChild(card);   

});


let flippedCards = [];
let matchCount =0;
const handleFlip = (card, value) =>{
    card.classList.add("flipped");
    flippedCards.push({card,value});
    console.log(flippedCards);

    if(flippedCards.length===2){
        let [firstCard, secondCard] = flippedCards;
        if(firstCard.value===secondCard.value){
         setTimeout(()=>{
            firstCard.card.style.visibility = "hidden";
            secondCard.card.style.visibility = "hidden";
            flippedCards=[];
            matchCount+=2;
            score.textContent= matchCount;
            if(fullValues.length===matchCount){
                alert("You won!");
                window.location.reload();  
            }
         },500);    
        }else{
            setTimeout(() => {
            firstCard.card.classList.remove("flipped");
            secondCard.card.classList.remove ("flipped");
            flippedCards=[];
            }, 500);
        }
    }
}
