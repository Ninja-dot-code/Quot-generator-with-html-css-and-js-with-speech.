const quottext = document.querySelector('.quot')
const quotbtn = document.querySelector('.btn')
const author = document.querySelector('.name')
const loader = document.querySelector('.loading')
const soundbtn = document.querySelector('.sound')
const twitterbtn = document.querySelector('.twitter')
const copybtn = document.querySelector('.copy')
// function Quotgenerator(){
//    fetch('https://quoteslate.vercel.app/api/quotes/random')
//   .then(res => res.json())
//   .then(data => console.log(data));
// quottext.textContent = data.quote
//  
// }
async function Quotgenerator() {
 loader.classList.add('loader')
  setTimeout(async() => {
     
     const a = await fetch('https://quoteslate.vercel.app/api/quotes/random');
  const data = await a.json();
  loader.classList.remove('loader')
  
  quottext.textContent = data.quote
  author.textContent = data.author
  }, 2000);
 

 

}
soundbtn.addEventListener('click',(e)=>{
    let uttersound = new SpeechSynthesisUtterance(`${quottext.textContent} by ${author.textContent}`);
    speechSynthesis.speak(uttersound);


})
copybtn.addEventListener('click',(e)=>{
   navigator.clipboard.writeText(quottext.textContent)
   alert('text copied')

})
twitterbtn.addEventListener('click',(e)=>{
    let facebookupload = `https://x.com/compose/post?url=${quottext.textContent}` ;
    window.open(facebookupload,'_blank')



})

quotbtn.addEventListener('click', Quotgenerator);