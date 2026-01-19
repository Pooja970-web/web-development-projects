const btnEl=document.querySelector(".btn");
const inputEl=document.getElementById("input");
const coptIconEl=document.querySelector(".fa-copy");
const copyIconEl=document.querySelector("fa-copy");
btnEl.addEventListener("click",()=>{createPassword();});
coptIconEl.addEventListener("click",()=>{
  copyPassword();
})
function createPassword(){
  const Chars="0123456789abcdefghijklmnopqrstuvwxyz@#!$%^&*()_+?:{}[]ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const passwordLength=14;
  let password="";
  for(let index=0;index<passwordlength;index++){
    const randomNum=Math.floor(Math.random()*Chars.length);
    password+=chars.substring(randomNum,randomNum+1)
  }
inputEl.value=password;}
function copyPassword(){
  inputEl.ariaSelected();
  inputEl.setselectionRange(0,9999);
  navigator.clipboard.writeText(inputEl.value);
}