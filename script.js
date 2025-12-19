//getting date  
const date = new Date();  
const days = date.getDate();  
const month = date.getMonth() + 1;  
const year = date.getFullYear();  
  
//list of all the images in img/ornaments and a list of emojis the top decoration thing can be  
const ornamentImg = ["1th.jpg", "2th.jpg", "3th.jpg", "4th.jpg", "5th.jpg", "6th.jpg", "7th.jpg", "8th.jpg", "9th.jpg", "10th.jpg", "11th.jpg", "12th.jpg", "13th.jpg", "14th.jpg", "15th.jpg", "16th.jpg", "17th.jpg", "18th.jpg", "19th.jpg", "20th.jpg", "21st.jpg", "22nd.jpg", "23rd.jpg", "24th.jpg"];  
const stars = ["⭐", "💫", "💖", "🎄", "🏴‍☠️", "👾"];  
  
function changeStar(){  
    let randomIndex = Math.floor(Math.random() * 6 );  
    document.getElementById("star").innerText = stars[randomIndex];  
}  
  
//checks if the HTML elements have loaded before doing anything  
document.addEventListener('DOMContentLoaded', () => {  
    //sets the elements with the IDs to variables for easy access!  
    const decorations = document.getElementById("decorations");  
    const dateText = document.getElementById("date");  
    const star = document.getElementById("star");  
  
    //sets the text inside dateText to DD/MM/YY (the superior format)  
    dateText.innerText = days + "/" + month + "/" + year;  
  
    //checks if the month is december  
    if(month === 12){  
        let daysTilChristmas = Math.max(25-days,0);  
  
        //for each day til christmas; it adds another ornament to the christmas tree  
        for(let i = 0; i < daysTilChristmas; i++){  
            const randomImg= ornamentImg[Math.floor(Math.random()*18)]  
            decorations.innerHTML += `<img src="img/ornaments/${randomImg}" class="ornament" id="ornament${i}">`;  
            const ornament = document.getElementById("ornament"+i);  
            //sets the margins to a random value between (4,3) and (14,5)  
            ornament.style.marginLeft = (Math.random()*10+4)+"rem";  
            ornament.style.marginTop = (Math.random()*2+3)+"rem";  
        }  
    }  
  
    star.addEventListener('click', changeStar);  
})