"use client";

import React, { useEffect } from "react"
import "./style.css"

export default function Experience() {
  const [popUpContent, setPopUpContent] = React.useState("")
  const [popUpIndex, setPopUpIndex] = React.useState(0)
  const [closePopUp, setClosePopUp] = React.useState(false)

  const timeline = ["Code Ninjas Coding Instructor", "Code Ninjas Summer Camp Instructor", "Code Ninjas FIRST LEGO Robotics Coach", 
    "BEd Practicum Block 1", "BEd Practicum Block 2", "Student Experiential Education Placement @ Innovation Hub", 
    "Japan International Alternative Placement", "BEd Practicum Block 3", "BEd Practicum Block 4"
  ]

  const getTextFile = async (filepath) => {
    const res = await fetch(`./experience-text/${filepath}`);
    if (!res.ok) {
      console.log("error, didn't work")
    }
    return res.text();
  }
  useEffect(() => {
    getTextFile(`book${popUpIndex + 1}.txt`).then((res) => {
      setPopUpContent(res)
    })
  }, [popUpIndex]);

  const PopUp = ({ index }) => (
    <>
    {!closePopUp && (
      <div className={`bg-primary border-2 w-3/4  lg:w-1/2 h-2/3 absolute z-2 flex flex-row-reverse items-start p-5  ${closePopUp ? "" : "animate-fadein"}`}>
        <span className="material-symbols-outlined w-fit h-fit cursor-pointer" onClick={() => setClosePopUp(true)}>close</span>
        <div className="w-full h-full">
          {/* Content */}
          <h3 className="!font-extrabold">{timeline[index]}</h3>
          <p className="bg-amber-50 max-h-10/12 overflow-y-auto mt-3 whitespace-pre-wrap">{popUpContent}</p>
        </div>
      </div>
    )}</>
  );

  return (
    // minimum height for nav bar is 3.5rem based on tailwind css 'min-h-14'
    <div className="w-screen h-[calc(100svh-3.5rem)] bg-[url('/pink-striped-wallpaper.png')] flex justify-center items-center">
      {/* CSS link to Google font icon for close icon in PopUp component */}
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0&icon_names=close" />
      
      <PopUp index={popUpIndex}></PopUp>
      <div className="self-center w-[1000px] h-[400px] mt-20 pb-20 px-40 bg-cover bg-bottom bg-no-repeat bg-[url(/shelf.png)] flex flex-nowrap">
        {timeline.map((experience, index) => (
          <div key={index} className={`${index === 0 || index === 8 ? "book-end" : ""} tooltip`}>
            <span className="tooltiptext">{experience}</span>
            <img src={`/book${index + 1}.png`} width={80} height={200} className="w-[100%] h-[100%]"
              onClick={() => {
                setPopUpIndex(index);
                setClosePopUp(false);
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
