const buttons = document.querySelectorAll('.button')
 const body = document.querySelector("body")


buttons.forEach(function(button){
 console.log(button);
  button.addEventListener('click', function (bithi){
  console.log(bithi)
  console.log(bithi.target);
  if (bithi.target.id ==='grey'){
    body.style.backgroundColor = bithi.target.id;
  }

 if (bithi.target.id ==='white'){
    body.style.backgroundColor = bithi.target.id;
  }

   if (bithi.target.id ==='yellow'){
    body.style.backgroundColor = bithi.target.id;
  }

   if (bithi.target.id ==='purple'){
    body.style.backgroundColor = bithi.target.id;
  }









});
 
});