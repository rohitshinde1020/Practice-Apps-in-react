// import { useEffect, useRef } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";

// gsap.registerPlugin(ScrollTrigger);

// export default function App() {
//   const boxRef = useRef([]);

//   // useEffect(() => {
//   //   const hello = gsap.context(() => {

//   //     gsap.to(boxRef.current, {
//   //       y: 50,
//   //       opacity: 0,
//   //       duration: 2,
//   //       delay: 1,
//   //     });

//   //   });

//   //   return ()=>hello.revert();


//   // },[]);

//   useEffect(() => {
//     gsap.from(boxRef.current, {
//       y: 50,
//       scale: 0.2,
//       opacity: 0,
//       delay: 2,
//       scrollTrigger: {
//         trigger: boxRef.current,
//         markers: true,
//         start: "top 70%",
//         scrub: true,
//       }
//     })

//   })

//   return (
//     <>
//       <div className="h-auto w-full  bg-black">
//         {[1, 2].map((elem, idx) => {
//           return (

//             <div
//               key={idx}
//               ref={(elem) => boxRef.current[idx] = elem}
//               className="text-white text-4xl font-bold h-[800px] flex items-center justify-center"
//             >
//               Hello GSAP 🚀
//             </div>



//           )
//         })}
//       </div>
//     </>
//   )

//   return (
//     <>

//     </>
//   )
// }


// import { useEffect, useRef } from "react";
// import gsap from "gsap";

// export default function App() {
//   const containerRef = useRef(null);

//   useEffect(() => {
//     const ctx = gsap.context(() => {
//       gsap.from(".box", {
//         y: 40,
//         opacity: 0,
//         stagger: 0.15,
//         duration: 1,
//       });
//     }, containerRef);

//     return () => ctx.revert();
//   }, []);

//   return (
//     <div
//       ref={containerRef}
//       className="min-h-screen bg-black flex gap-6 items-center justify-center"
//     >
//       {[1, 2, 3, 4].map((item) => (
//         <div
//           key={item}
//           className="box w-32 h-32 bg-blue-500 flex items-center justify-center text-white font-bold"
//         >
//           Box {item}
//         </div>
//       ))}
//     </div>
//   );
// }

// import { useEffect, useRef } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";

// gsap.registerPlugin(ScrollTrigger);

// export default function App() {
//   const cardsRef = useRef([]);

//   useEffect(() => {
//     gsap.from(cardsRef.current, {
//       y: 80,
//       opacity: 0,
//       stagger: 0.2,
//       duration: 1,
//       scrollTrigger: {
//         trigger: cardsRef.current[0],
//         start: "top 80%",
//       },
//     });
//   }, []);

//   return (
//     <div className="min-h-screen bg-black flex gap-6 items-center justify-center">
//       {[1, 2, 3].map((item, i) => (
//         <div
//           key={item}
//           ref={(el) => (cardsRef.current[i] = el)}
//           className="w-40 h-40 bg-green-500 text-white flex items-center justify-center"
//         >
//           Card {item}
//         </div>
//       ))}
//     </div>
//   );
// }



import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const sectionRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(textRef.current, {
        y: 100,
        opacity: 0,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top",
          markers: true,
          end: "+=500",
          pin: true,
          scrub: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="bg-black text-white">
      <div className="h-screen flex items-center justify-center">
        Scroll Down ⬇️
      </div>

      <section
        ref={sectionRef}
        className="h-screen flex items-center justify-center bg-red-200"
      >
        <h1 ref={textRef} className="text-5xl font-bold">
          Pinned & Scrubbed 🚀
        </h1>
      </section>

      <div className="h-screen flex items-center justify-center">
        Scroll Ends 👋
      </div>
    </div>
  );
}



