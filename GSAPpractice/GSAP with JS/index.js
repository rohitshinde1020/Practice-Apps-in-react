gsap.from(".box1",{
    opacity: 0,
    x:700,
    delay:1,
    duration:2,
    repeat:-1,
    yoyo:true,
    rotate:90
})
gsap.from(".box2",{
    opacity: 0.2,
    delay:1,
    x:700,
    duration:2,
    stagger:1,
    repeat:-1,
    backgroundColor:"green",
    yoyo:true,
    scrollTrigger:{
        trigger:".box2",
        start:"top center",
        end:"bottom center",
        scrub:true,
        markers:true
    }
    
    
})