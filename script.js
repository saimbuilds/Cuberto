Shery.mouseFollower();
Shery.makeMagnet(".magnet");
Shery.hoverWithMediaCircle(".hover", {
    videos : ["./0.mp4", "./2.mp4", "./3.mp4"]
})
gsap.to(".fleft-elem",{
  scrollTrigger: {
    trigger: "#fimages",
    top: "top top",
    pin: true,
    end: "bottom bottom",
    scrub: 1,
    endTrigger: ".last"
  },
  y: "-300%",
  ease: Power1
})
let sections = document.querySelectorAll(".fleft-elem")
Shery.imageEffect(".images", {
  style:5,
  slideStyle: (setScroll) =>{
    sections.forEach(function(section, index){
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        scrub:1,
        onUpdate: function(prog){
          console.log(prog.progress);
          
        }
      })
    })
  }
})