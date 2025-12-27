 document.getElementById("about").addEventListener("click",()=>{
   window.location.href = "./about.html"
 })

 let cursor = document.getElementById("cursor");

 document.querySelector("body").addEventListener("mousemove", (crs)=>{
    gsap.to(cursor ,{
        x: crs.x,
        y: crs.y,
        duration: 0.3,
    })

})

function section1(){

var tl = gsap.timeline()

tl.from("nav h1, nav h4, nav button",{
    y: -20,
    opacity:0,
    duration:1,
    delay: 0.5,
    stagger:0.2


})



tl.from(".center-part1 h1",{
    x: -300,
    opacity:0,
    duration:0.7

})
tl.from(".center-part1 p",{
    x: -300,
    opacity:0,
    duration:0.5

})

tl.from(".center-part1 button",{
   
    opacity:0,
    duration:0.5

});

tl.from(".center-part2 img",{
    opacity:0,
    duration:0.5,
    x:200

},"-=2");

tl.from(".section1bottom img",{
    opacity:0,
    y:200,
    stagger:0.1,
    duration:0.15
});

};

function section2(){
    

var tl2 = gsap.timeline({
    scrollTrigger:{
        trigger:".section2",
        scroller:"body",
        start:"top 50%",
        end:"top 10%",
        scrub:2,
    }
})

tl2.from(".services",{
    y:30,
    opacity:0
});

tl2.from("#left1",{
    x:-300,
    opacity:0,
    duration:1

},"uper");

tl2.from("#right1",{
    x:300,
    opacity:0,
    duration:1

},"uper")

tl2.from("#left2",{
    x:-300,
    opacity:0,
    duration:1

},"nechy")

tl2.from("#right2",{
    x:300,
    opacity:0,
    duration:1

},"nechy");


}

function section3(){
    
var tl3 = gsap.timeline({
    scrollTrigger:{
        trigger:".section3",
        scroller:"body",
        start:"top 50%",
        end:"top 10%",
        scrub:2,
    }
})


tl3.from(".main-part1 h1 , .main-part1 p ",{
    x:-300,
    duration:2,
    opacity:0,
    stagger:1

})

tl3.from(".main-part1 button",{
    opacity:0,
    duration:0.5 
},"-=1.5")



tl3.from(".main-part2 img",{
    x:300,
    duration:1,
    opacity:0
})

}


function section4(){
    var tl4 = gsap.timeline({
    scrollTrigger:{
        trigger:".section4",
        scroller:"body",
        start:"top 50%",
        end:"top 20%",
        scrub:2,
    }
})

tl4.from(".study ",{
       y:30,
    opacity:0


})

tl4.from(".three-part1 , .three-part2 , .three-part3",{
    y:300,
    opacity:0,
    duration:1.2,
    stagger:2

},"-=1.4")

}

var hamburger = document.querySelector(".hamburger");
var menu = document.querySelector(".part2");
var openIcon = document.querySelector(".open");
var closeIcon = document.querySelector(".close");

var isOpen = false;

hamburger.addEventListener("click", function () {

  if (!isOpen) {

    // menu open
    gsap.to(menu, {
      right: 0,
      duration: 0.6,
      ease: "power3.out"
    });

    openIcon.style.display = "none";
    closeIcon.style.display = "block";

    isOpen = true;

  } else {

    // menu close
    gsap.to(menu, {
      right: "-100%",
      duration: 0.6,
      ease: "power3.in"
    });

    
    openIcon.style.display = "block";
    closeIcon.style.display = "none";
    

    isOpen = false;
  }
});


 section1()
 section2()
 section3()
 section4()


