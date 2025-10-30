// Get Slider Items | Array.from [es6 feature]
var sliderImages = Array.from(document.querySelectorAll('.slider-container img'));

// Get Number OF Slides
var slidesCount = sliderImages.length;

// Set Cirrent Slide
var currentSlide = 1; 

// Slide Number Element
var slideNumberElement = document.getElementById('slide-number');

// preveious and Next Buttons
var nextButton = document.getElementById('next');
var prevtButton = document.getElementById('prev');

// Handle Cilck On Previous and Next Buttons

nextButton.onclick = nextSlide;
prevtButton.onclick = prevSlide;


// Crate The Main uL Element
var paginationElement = document.createElement('ul');

// Set ID On Created Element
paginationElement.setAttribute('id', 'padgination-ul');


// Create List Items Based On Slides Count
for (var i = 1; i<= slidesCount; i++){

  // Create The LI
  var paginationItem = document.createElement('li');

  // set Custom Sttribute
  paginationItem.setAttribute('data-index', i);

  // Set Item Content
  paginationItem.appendChild(document.createTextNode(i));

  // Append Items To The Main Ul List
  paginationElement.appendChild(paginationItem);
}


// Add The Created Ul ELment o The Page
document.getElementById('indicators').appendChild(paginationElement);

// Get The New Created Ul 
var paginationCreatedUl = document.getElementById('padgination-ul');

// Get pagination Items Items | Array.from [es6 feature]
var paginationBullets = Array.from(document.querySelectorAll('#padgination-ul li'));


// Loop Through All Bulletes Items
for (var i = 0; i < paginationBullets.length; i++) {
  paginationBullets[i].onclick = function () {
    currentSlide = parseInt(this.getAttribute("data-index"));
    theChecker();
  }

}

// Trigger The checker Function
theChecker();

// next Slide Function

function nextSlide() {

  if (nextButton.classList.contains('disabled')) {
    return false;
  }else{
    currentSlide++;
  theChecker();
  }
}

function prevSlide() {
  if (prevtButton.classList.contains('disabled')) {
    return false;
  }else{
    currentSlide--;
  theChecker();
  }
}


// Create The Checker Function
function theChecker(){

  // Set The Slide Number
  slideNumberElement.textContent = "Slide #" + (currentSlide) + ' of ' + (slidesCount);

  //removeAllActive class
  removeAllActive();

  // Set Active Class On Current Slide
  sliderImages[currentSlide - 1].classList.add('active');

  // Set Active Class On Current Pagination item
  paginationCreatedUl.children[currentSlide - 1].classList.add("active");
  
  // check if cuurent slide us The First
  if (currentSlide ==  1) {


    // Add Dusabld Class On Previous Button
    prevtButton.classList.add('disabled');

  } else{

    // Remove Dusabld Class On Previous Button
    prevtButton.classList.remove('disabled');
    
  }
  // check if cuurent slide us The Last
  if (currentSlide ==  slidesCount) {


    // Add Dusabld Class On Next Button
    nextButton.classList.add('disabled');

  } else{

    // Remove Dusabld Class On Next Button
    nextButton.classList.remove('disabled');
    
  }

  
}


// Remove All ACtive Classes From Images And pagination Bullets
function removeAllActive() {

  //loop Through Tmages
  sliderImages.forEach(function (img) {

    img.classList.remove('active');

  });

  // loop Through pagination Bullets
  paginationBullets.forEach(function (bullet) {

    bullet.classList.remove("active");

  })
}