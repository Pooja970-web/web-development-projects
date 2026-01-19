function calculateMaturityAmount(){
  //Get input values from the form elements
  const principal=parseFloat(document.getElementById("principal").value);
  const intersRate=parseFloat(document.getElementById("interestRate").value);
  const tenure=parseFloat(document.getElementById("tenure").value);
//Perform the calculation
const maturityAmount=principal+(principal*intersrate*tenure)/100;
document.getElementById("result").innerText = `Maturity Amount: ${maturityAmount.toFixed(2)}`;
}
//Attach the event listener to the button
document.getElementById("calculateBtn").addEventListener("click", calculateMaturityAmount);