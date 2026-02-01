// gsap.from("h1", {
//     y:-20,
//     duration:1,
//     delay:1,
// })

var tl = gsap.timeline();

tl.from("h1", {
    y:-20,
    opacity:0,
    duration:1,
    delay:0.5
})
tl.from("h2", {
    y:-20,
    opacity:0,
    duration:1,
    delay:0,
    stagger:0.3
})
// gsap.from("h1", {
//     y:-20,
//     opacity:0,
//     duration:1,
//     delay:1
// })
// gsap.from("h2", {
//     y:-20,
//     opacity:0,
//     duration:1,
//     delay:2,
//     stagger:0.3
// })
