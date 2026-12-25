"use client";

import React, { useEffect } from "react";
import "./style.css";

export default function Experience() {
  const [popUpContent, setPopUpContent] = React.useState("")
  const [popUpIndex, setPopUpIndex] = React.useState(0)
  const [closePopUp, setClosePopUp] = React.useState(true)
  const [currImg, setCurrImg] = React.useState(0)

  const timeline = ["Coding Instructor", "Lead Summer Camp Instructor", "FIRST LEGO Robotics Coach", 
    "BEd Practicum Block 1", "BEd Practicum Block 2", "Student Experiential Education Placement @ Innovation Hub", 
    "Japan International Alternative Placement", "BEd Practicum Block 3", "BEd Practicum Block 4"
  ]
  // list containing the total number of image files for books 1 - 9 in the public folder
  const totalBookImgs = [0, 12, 13, 0, 0, 0, 0, 0, 0]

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
    console.log("reload content")
  }, [popUpIndex]);

  function handleLeftClick() {
    if (currImg === 0) return;
    console.log(currImg - 1)
    setCurrImg(currImg - 1)
  }

  function handleRightClick() {
    if (currImg === totalBookImgs[popUpIndex] - 1) return;
    console.log(currImg + 1)
    setCurrImg(currImg + 1)
  }

  const Carousel = ({ imgs, descriptions }) => (
    <>
    {totalBookImgs[popUpIndex] > 0 && (
      <div className="w-full h-fit my-3 flex justify-center items-center">
        <span className={`material-symbols-outlined text-[#2f544b] ${currImg === 0 ? "cursor-not-allowed" : "cursor-pointer hover:text-amber-50"}`} onClick={() => handleLeftClick()}>chevron_left</span>
        <div className="w-3/4 h-fit flex flex-col gap-2 items-center">
          <img width={400} height={100} src={`./book${popUpIndex + 1}-imgs/${currImg}.jpg`} className=""/>
          <p className="w-3/4 !text-base">book 2hgfghfghfghfgvbn mnbnvhgsdf sdf sdfsdsjhdbfjs dhjds fjsdhf jsdhfgsjdh gfjsd fgsdjgfsdjh fftgdgf jhggjhg jhgjgjg</p>
        </div>
        <span className={`material-symbols-outlined text-[#2f544b] ${currImg === totalBookImgs[popUpIndex] - 1 ? "cursor-not-allowed" : "cursor-pointer hover:text-amber-50"}`} onClick={() => handleRightClick()}>chevron_right</span>
      </div>
    )}</>
  );

  const PopUp = ({ index }) => (
    <>
    {!closePopUp && (
      <div className={`bg-[#4f8276] text-amber-50 border-[#2f544b] border-2 w-3/4  lg:w-1/2 h-2/3 absolute z-2 flex flex-row-reverse items-start p-5 rounded-md ${closePopUp ? "" : "animate-fade-in"}`}>
        <span className="material-symbols-outlined w-fit h-fit cursor-pointer text-[#2f544b] hover:text-amber-50" onClick={() => setClosePopUp(true)}>close</span>
        <div className="w-full h-full">
          {/* Content */}
          <h3 className="!font-extrabold">{timeline[index]}</h3>
          <div className="max-h-10/12 overflow-y-auto scrollbar-thin scrollbar-thumb-[#2f544b] absolute pr-2 mr-3 mt-3 whitespace-pre-wrap">
            <Carousel></Carousel>
            <p>{popUpContent}</p>
          </div>
        </div>
      </div>
    )}</>
  );

  return (
    // minimum height for nav bar is 3.5rem based on tailwind css 'min-h-14'
    <div className="w-screen h-[calc(100svh-3.5rem)] bg-[url('/pink-striped-wallpaper.png')] flex justify-center items-center">
      {/* CSS link to Google font icon for close icon in PopUp component */}
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0" />
      
      <div className="bg-[#4f8276] text-amber-50 border-[#2f544b] border-2 rounded-md w-fit h-fit p-3 absolute top-20 z-2 animate-fade-in-out">
        <p>Click on a book for more details on my experience</p>
      </div>
      <PopUp index={popUpIndex}></PopUp>
      <div className="self-center w-[1000px] h-[400px] mt-20 pb-20 px-40 bg-cover bg-bottom bg-no-repeat bg-[url(/shelf.png)] flex flex-nowrap">
        {timeline.map((experience, index) => (
          <div key={index} className={`${index === 0 || index === 8 ? "book-end" : ""} tooltip`}>
            <span className="tooltiptext">{experience}</span>
            <img src={`/book${index + 1}.png`} width={80} height={200} className="w-[100%] h-[100%]"
              onClick={() => {
                setPopUpIndex(index);
                setClosePopUp(false);
                setCurrImg(0);
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
