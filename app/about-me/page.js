"use client";

import { useEffect, useState } from "react";
import { portfoliourl } from "../portfoliourl";

export default function AboutMe() {
  const noteHexCode = ["#ffd6a5", "#fdffb6", "#caffbf", "#9bf6ff", "#a0c4ff", "#bdb2ff", "#ffc6ff"]
  const pinHexCode = ["#0affc2", "#00ccf5", "#ff7700", "#f50076", "#ffcf00"]

  function Note({ type, content }) {
    const [pinRandom, setPinRandom] = useState(0)
    const [noteColour, setNoteColour] = useState(0)

    useEffect(() => {
      // formula for generating random numnber: Math.floor(Math.random() * (max - min + 1) + min)
      // Math.random() generates a random decimal number between 0 (inclusive) to 1 (exclusive)
      // Math.floor() gets rid of the decimal places of a float without rounding up
      if (type === "title") {
        setNoteColour("#F1C8C2")
      }
      else if (type === "subtitle") {
        setNoteColour("#F5847F")
      }
      else {
        setNoteColour(noteHexCode[Math.floor(Math.random() * noteHexCode.length)])
      }
      setPinRandom(Math.floor(Math.random() * pinHexCode.length))
    }, []);

    return (
      <div style={{ backgroundColor: noteColour, boxShadow: "0 10px 10px -2px #734b1d" }} className="w-fit h-fit p-5">
        {type === "title" && (
          <div className="w-full h-full relative">
            <div style={{ backgroundColor: pinHexCode[pinRandom], boxShadow: "0 8px 6px -4px gray" }} className="w-6 h-6 absolute bottom-full left-1/2 -ml-3 mb-1 self-center rounded-4xl"></div>
            <h2>{content}</h2>
          </div>
        )}
        {type === "subtitle" && (
          <div className="w-full h-full relative">
            <div style={{ backgroundColor: pinHexCode[pinRandom], boxShadow: "0 8px 6px -4px gray" }} className="w-6 h-6 absolute bottom-full left-1/2 -ml-3 mb-1 self-center rounded-4xl"></div>
            <h3>{content}</h3>
          </div>
        )}
        {type === "subtitle2" && (
          <div className="w-full h-full relative">
            <div style={{ backgroundColor: pinHexCode[pinRandom], boxShadow: "0 8px 6px -4px gray" }} className="w-6 h-6 absolute bottom-full left-1/2 -ml-3 mb-1 self-center rounded-4xl"></div>
            <h3 className="!text-[1.2rem]">{content}</h3>
          </div>
        )}
        {type === "paragraph" && (
          <div className="w-full h-full relative">
            <div style={{ backgroundColor: pinHexCode[pinRandom], boxShadow: "0 8px 6px -4px gray" }} className="w-6 h-6 absolute bottom-full left-0 -ml-3 mb-1 self-center rounded-4xl"></div>
            <div style={{ backgroundColor: pinHexCode[pinRandom], boxShadow: "0 8px 6px -4px gray" }} className="w-6 h-6 absolute bottom-full left-full -ml-3 mb-1 self-center rounded-4xl"></div>
            <p>{content}</p>
          </div>
        )}
      </div>
    );
  }

  // const Note = ({ color, type, content }) => (
  //   <div style={{ backgroundColor: color }} className="w-fit h-fit p-5">
  //     {type === "title" && (
  //       <div className="w-full h-full relative">
  //         <div style={{ backgroundColor: pinHexCode[randomColour[1]] }} className="w-8 h-8 absolute bottom-full left-1/2 -ml-3 self-center rounded-4xl"></div>
  //         <h2>{content}</h2>
  //       </div>
  //     )}
  //     {type === "subtitle" && (
  //       <div className="w-full h-full relative">
  //         <div style={{ backgroundColor: pinHexCode[randomColour[1]] }} className="w-8 h-8 absolute bottom-full left-1/2 -ml-3 self-center rounded-4xl"></div>
  //         <h3>{content}</h3>
  //       </div>
  //     )}
  //     {type === "paragraph" && (
  //       <div className="w-full h-full relative">
  //         <div style={{ backgroundColor: pinHexCode[randomColour[1]] }} className="w-8 h-8 absolute bottom-full left-1/2 -ml-3 self-center rounded-4xl"></div>
  //         <p>{content}</p>
  //       </div>
  //     )}
  //   </div>
  // );

  return (
    <div style={{ backgroundImage: `url('${portfoliourl}/pink-striped-wallpaper.png')` }} className="w-screen h-fit flex justify-center py-10">
      <div style={{ backgroundImage: `url('${portfoliourl}/bulletin-board.png')` }} className="w-11/12 min-h-screen bg-amber-50 p-10 bg-cover bg-center bg-fixed border-[#fcc07e] border-20">
        <Note type={"title"} content={"Who Am I..."}></Note>
        <div className="w-full h-fit flex flex-col md:flex-row my-10 gap-10 justify-between">
          <div className="flex flex-col w-full md:w-1/2 h-fit items-center gap-5">
            <Note type={"subtitle"} content={"As a Person?"}></Note>
            <Note type={"paragraph"} content={"Unlike those who have always wanted to be a teacher, the thought of being a teacher as a profession has never crossed my younger self’s mind. However, I have always enjoyed teaching children and sharing my knowledge."}></Note>
            <Note type={"paragraph"} content={"Since high school, I have always been interested in coding so I decided to pursue computer science as my undergraduate program and career. However, after I graduated with my undergraduate degree, I felt out of place compared to my fellow peers who were graduating alongside me, like a small fish in a big pond."}></Note>
            <Note type={"paragraph"} content={"I had my first teaching experience at Code Ninjas as a Coding Instructor. Through my time at Code Ninjas, I found teaching children coding fun, which helped me re-discover my old passion for coding as well as opening a new door to teaching. I started taking many other teaching opportunities at Code Ninjas, such as a Lead Summer Camp Instructor and Robotics Coach. These experiences gave me an insight into what it means to be a teacher and the impact an educator can have on students."}></Note>
            <Note type={"paragraph"} content={"During my time working with children in Code Ninjas, I have seen students’ dependence on AI and the growing problem with students using AI long term. As a computer science graduate, I am aware of today's era of technology and information, as well as technology becoming a foundational tool for education. However, due to the unrestricted access of technology and AI, it is important to use such technology safely, responsibly, and ethically. Thus, my passion evolved into empowering children with the knowledge and essential life skills necessary in a technology-driven world, such as problem solving, logic, creativity, leadership, and collaboration. "}></Note>
          </div>
          <div className="flex flex-col w-full md:w-1/2 h-fit items-center gap-5">
            <Note type={"subtitle"} content={"As an Educator?"}></Note>
            <Note type={"paragraph"} content={"As an emerging educator, I am still developing and exploring my identity as an educator. But from my past teaching experiences, I believe an ideal educator should be empathetic, determined, patient, and adaptable. My belief of an ideal teacher is what shaped my educator identity throughout my practicum blocks and other teaching experiences."}></Note>
            <Note type={"subtitle2"} content={"Empathetic"}></Note>
            <Note type={"paragraph"} content={"It is important to me to actively listen to and respond to the inquiries, thoughts, experiences, and challenges of each student, no matter the significance. Even listening and acknowledging a student sharing an exciting event that occurred on the weekend will brighten up the student’s day. I understand that students can come from a variety of diverse backgrounds, situations, or circumstances. I empathize with students regardless of their background because I strive to create an environment where students feel safe (physically and emotionally), belonging, and supported."}></Note>
            <Note type={"subtitle2"} content={"Determined"}></Note>
            <Note type={"paragraph"} content={"I am committed to developing each and every student's learning and growth. To accomplish this, my goal is to create a safe, inclusive, supportive learning environment where students feel comfortable and motivated to participate in the lesson and take the initiative to challenge themselves. I recognize that many classes have students with a learning gap or lower grade level. However, it is important to remain persistent by not giving up or losing hope in a student’s learning progress as students will persevere with enough effort and resources. As my associate teacher said, it is normal for teachers to make mistakes or for lessons to go wrong. So, I strive to be resilient as an educator; I quickly recover, reflect on what went wrong and what should I have done, and work to improve or prevent it from happening again."}></Note>
            <Note type={"subtitle2"} content={"Patient"}></Note>
            <Note type={"paragraph"} content={"Being patient is an important quality for an educator. Along with being persistent, I believe an educator must be patient in each student’s progress in learning because each student learns differently, especially students below grade level or students with exceptionalities who may need extra time to understand concepts. As a result, I understand it is important to pause a lesson if students are not understanding a topic, provide more practice or time to understand the lesson, and take another approach in explaining the lesson materials."}></Note>
            <Note type={"subtitle2"} content={"Adaptable"}></Note>
            <Note type={"paragraph"} content={"I strive to be adaptable in lesson planning and instructional approaches because classrooms can be unpredictable. Being adaptable as an educator means switching instructional approaches/explanations, implementing scaffolds, modifying lesson objectives, or adjusting pacing during lessons in real-time. This includes being flexible and making changes to the lesson when students are struggling to stay engaged in the lesson, such as giving students a brain break or gamifying the task to keep the students engaged and motivated to participate."}></Note>
          </div>
        </div>
      </div>
    </div>
  );
}

