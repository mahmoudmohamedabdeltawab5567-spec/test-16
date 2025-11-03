var allImag = Array.from(document.querySelectorAll("img"));
var lightContainer = document.getElementById("lightContainer");
var closeSlideIcon = document.getElementById("closeSlideIcon");

var currentImageIndex;

for (var i = 0; i < allImag.length; i++) {
  allImag[i].addEventListener("click", function (e) {
    //show model
    lightContainer.classList.replace("d-none", "d-flex");

    //show dynamic image
    var currentImageSrc = e.target.getAttribute("src");
    lightContainer.firstElementChild.style.cssText = `background-image: url(${currentImageSrc});`;

    //we need to get index when we click in image

    // var currentImageIndex = allImag.indexOf(e.target)  // first way to get index

    //second way to get index
    currentImageIndex = +e.target.closest(".image-item").dataset.imageIndex;
  });
}

// function nextSlide() {
//   // currentImageIndex = (currentImageIndex + 1) % allImag.length  /// 

//   currentImageIndex++;

// if(currentImageIndex == allImag.length){
//   currentImageIndex = 0
// }

//   var imgSrc = allImag[currentImageIndex].getAttribute("src");
//   lightContainer.firstElementChild.style.cssText = `background-image: url(${imgSrc});`;
// }

// closeSlideIcon.nextElementSibling.addEventListener("click", function () {
//   nextSlide();
// });

// function previousSlide() {
//   currentImageIndex--;

//   if(currentImageIndex < 0){
//     currentImageIndex = allImag.length - 1 ;
//   }

//   var imgSrc = allImag[currentImageIndex].getAttribute("src");
//   lightContainer.firstElementChild.style.cssText = `background-image: url(${imgSrc});`;
// }

// closeSlideIcon.previousElementSibling.addEventListener("click", function () {
//   previousSlide();
// });

function closemodel(){
  lightContainer.classList.replace("d-flex","d-none")
}

function slide(step){  // 1   -1
  currentImageIndex = currentImageIndex + step;

  if(currentImageIndex == allImag.length){    
    currentImageIndex = 0;
  }
  else if(currentImageIndex < 0){

    currentImageIndex = allImag.length -1

  }

  var imgSrc = allImag[currentImageIndex].getAttribute("src");
  lightContainer.firstElementChild.style.cssText = `background-image: url(${imgSrc});`;

}

closeSlideIcon.nextElementSibling.addEventListener("click", function () {
  slide(1);
});

closeSlideIcon.previousElementSibling.addEventListener("click", function () {
  slide(-1);
});

closeSlideIcon.addEventListener("click" , function(){
  closemodel();
})

document.addEventListener("keydown", function(e){

if( e.key === 'ArrowRight' ){
  slide(1);
}
else if( e.key === 'ArrowLeft' ){
  slide(-1);
}
else if(e.key === 'Escape'){
  closemodel()
}


  
})

lightContainer.addEventListener("click" , function(e){
  if(e.target == e.currentTarget){
    closemodel()
  }
})




// var myHttp = new XMLHttpRequest();

// myHttp.open("GEt" , "https://jsonplaceholder.typicode.com/posts")
// myHttp.send();

// myHttp.responseType = "json";

// myHttp.addEventListener("load" , function(){
//    if(myHttp.status >= 200 && myHttp.status < 300 ){
//     console.log(myHttp.response);
//    }
// })
// myHttp.addEventListener("error" , function(){
//   console.log("error");
  
// })
