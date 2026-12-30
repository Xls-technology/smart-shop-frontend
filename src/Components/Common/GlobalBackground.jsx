
// import bgImage from "../../assets/background-image.jpg";

// function GlobalBackground() {
//   return (
//     <div
//       className="fixed inset-0 z-0 pointer-events-none"
//       style={{
//         backgroundImage: `url(${bgImage})`,
//         backgroundSize: "cover",
//         backgroundPosition: "center",
//         backgroundRepeat: "no-repeat",
//       }}
//     />
//   );
// }

// export default GlobalBackground;



import bgImage from "../../assets/background-image.jpg";

function GlobalBackground() {
  return (
    <div
      className="fixed inset-0 pointer-events-none"
      style={{
        backgroundImage: `url("${bgImage}")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        zIndex: 0,
      }}
    />
  );
}

export default GlobalBackground;
