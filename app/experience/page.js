"use client";

import React, { useEffect } from "react";
import "./style.css";
import { portfoliourl } from "../portfoliourl";

export default function Experience() {
  const [popUpContent, setPopUpContent] = React.useState("")
  const [popUpIndex, setPopUpIndex] = React.useState(0)
  const [closePopUp, setClosePopUp] = React.useState(true)
  const [currImg, setCurrImg] = React.useState(0)
  const [firstOpenPopUp, setFirstOpenPopUp] = React.useState(false)
  const [imgDescList, setImgDescList] = React.useState([])

  const timeline = ["Coding Instructor", "Lead Summer Camp Instructor", "FIRST LEGO Robotics Coach", 
    "BEd Practicum Block 1", "BEd Practicum Block 2", "Student Experiential Education Placement @ Innovation Hub", 
    "Japan International Alternative Placement", "BEd Practicum Block 3", "BEd Practicum Block 4"
  ]
  // list containing the total number of image files for books 1 - 9 in the public folder
  const totalBookImgs = [1, 14, 16, 19, 0, 0, 0, 0, 0]
  const book1ImgDesc = [
    "An example of a Build project that students create in each belt colour level by following the steps and requirements through block-based coding. In each project, students are either learning new programming or game development concepts as they following steps to create a game or demonstrating their knowledge by creating their own game without step-by-step instructions.",
  ]
  const book2ImgDesc = [
    "[HTML & CSS Web Development camp] A student creating a fan website about Minecraft for their final project.",
    "[AI Coding & Machine Learning camp] A student training a model to recognize specific hand position by taking pictures of their hand and inputting it into Google's Teachable Machine. Once the student finished training the model and exported the model, they imported it to a Scratch game project to control the player's movement based on their hand's position.",
    "[JR Coding & Circuits camp] A student learning how to code with a Microbit. They created a coding program that displayed a smiley face on the Microbit when a button was pressed.",
    "[JR LEGO Robotics & Coding camp] A student following steps on how to create a LEGO cable car using the LEGO SPIKE Essential kit. After they finished building it, they added code to the LEGO hub, allowing the \"cable car\" to move left to right on the \"cable\".",
    "[JR LEGO Robotics & Coding camp] A video showing the student from the previous picture running their code to move the LEGO hub left to right on the \"cable\" in a repeated loop.",
    "[JR LEGO Robotics & Coding camp] A video of a student running their code. They demonstrated their knowledge of events and loops by using multiple event blocks at the same time. One event involved displaying a sequence of LED lights/image in a forever loop and another event involved opening and closing the lid in a repeated loop.",
    "[JR Coding & Circuits camp; Part 1] A student learning what is inside a computer, the role of each component in a computer, and connecting it to circuits. After the mini lessons on the components of a computer, students created paper computer with the components of the computer labelled.",
    "[JR Coding & Circuits camp; Part 2] Continuation of the previous picture of a student's paper computer with the components of the computer labelled.",
    "A student's drawing on Code Ninjas made at the end of the weekly camp session.",
    "[3D Modeling Basics camp] I printed an aircraft, which was one of a student's 3D design that they created for their final project using an Original Prusa i3 3D printer. To prevent students from getting injured or burned as the 3D printer was operating, I warned the students on the danger with the printer, instructed them to keep a certain distance without touching the printer, operated the 3D printer and removed the aircraft from the plate of the 3D printer. ",
    "[3D Modeling Basics camp] A student comparing their aircraft with its corresponding 3D model. The student created their 3D model of the aircraft using the knowledge and tools learned from previous lessons on 3D modelling in Tinkercad.",
    "[3D Modeling Advanced camp] I printed a student's 3D model of a moveable figurine, in which they created for their final project. The student created a 3D figurine of their favourite character using their knowledge on moveable 3D design. Through the process of trial and error, they repeatedly modified the movable part after I printed the moveable part as a testing prototype. After printing a few prototypes, the student was able to successfully create a moveable figurine 3D model.",
    "[Roblox World Building camp] A student following along the code in the lesson on how to create an interactable door in Roblox Studio for their secret hideout world in Roblox. They customized their code to add their own unique door opening and closing sounds and animations.",
    "[Roblox World Building camp] A student conducting a live demo of playtesting their Roblox game and showing how to open the door to their secret hideout."
  ]
  const book3ImgDesc = [
    "Using a wireframe of the table containing diagrams of the missions, the team grouped the missions by the type of action that was needed to complete those missions (such as lifting, pressing, or moving). Then, they planned the path of the robot as it completes the missions (i.e., highlighted by the red ink), while prioritizing on completing missions with the most points (i.e., see the numbers beside the red lines/arrows) in the shortest path (i.e., see the pencil lines drawn around the missions). They brainstormed and designed the different robot arms and components necessary to complete the different types of missions; one robot arm to complete a task involving lifting, another to press on an object, and a component that allowed the robot to easily push an object.",
    "After planning and designing the robot and its components, the team started building their initial round of robot base and robot components. As a starting point, they followed the instructions to make a robot base build in an online resource. Through trial and error, they modified their robot base and component builds to consistently complete the missions in their robot runs. ",
    "After building their robot base and components, they started coding their robot run, testing their code by running the code, and observing the robot interacting with the objects/missions on the table. Through a repeating cycle of trial and error, they modified their code and robot base/component builds to consistently complete the missions in their robot runs. Under my guidance, they considered various factors in their robot runs when modifying their code or robot build, such as the position or angle of the robot before running the code and potential objects that can become obstacles in the robot's path.",
    "The short video showed the team running their code to successfully complete a mission in the earlier stages of the robot run. In this robot run, the robot requires a component and motor that can lift and move the object back to the \"home\" area. Although this robot run was successful, they made modifications to the code and robot build to ensure the robot consistently completes the mission on every robot run.",
    "The video showed the robot successfully completing five missions in one single robot run. This video was recorded in the later stages of improving the robot build and code. In the end, the team created two efficient robot components that was necessary in completing those five missions. Through a long cycle of modifying the robot build/code and running the code, the team was able to determine the precise distance and angle of the robot throughout the robot run to move in a consistent path. But the team still needed to modify the robot build and code to ensure the robot completes the last target mission (i.e., at the end of the video, the robot arm moves down and misses a hoop-shaped object).",
    "The video showed the robot completing another two missions in a different robot run. In this robot run, the team made two new robot components to complete the two missions shown in the video. Afterwards, I guided the team to connect or combine multiple robot runs together in order to complete as many missions as possible within the time constraint.",
    "The result of a student's research and idea for solution to the poor drainage problem (caused by climate change) in archaeological sites. Their solution was to add gravel trenches path around the site and shelter to redirect water to a different location, creating a proper drainage system as well as a safe walking path for archaeologists.",
    "A student wrote their research on the pros and cons of using shelters in archaeological sites. In addition, they also listed ideas of materials and features for the shelters.",
    "A student considered the location of an archaeological site in relation to the chosen problem. They suggested designing the shelter around the site such that it was partially drilled underground to combat against cases when the site was surrounded or near a large body of water.",
    "A showcase of each team member's research and ideas. I gathered and organized all of the team's research and ideas and the team worked together to decide what is their final solution to their chosen problem.",
    "The team started assembling and creating their innovation project Bristol board. They first planned the design and arrangement of the information. After I printed the necessary documents for the Bristol board, they divided the remaining work: cutting up the paper, creating designs or decorations for the board, gluing the papers onto the board, etc. I supervised them to ensure everyone was working safely, such as using scissors in a safe manner.",
    "In the practice tournament with other Code Ninjas teams, our team was split into three smaller teams to ensure everyone have practice doing a robot run in a mock tournament round. This gave the team an understanding of what a real tournament round looks like with match reps and judges. The team was able to practice and prepare for the qualifying tournament by testing different strategies, adapting to unexpected conditions, and building confidence before the real tournament. When the practice round did not go well, I asked the team to reflect on it: what went wrong and what can they do to fix it? (e.g., changing the starting position of the robot). Even thought this was a practice tournament, the team felt stressed and nervous. So, I encourage them and set my expectation: prioritize on having fun and gaining new experiences; it is okay if it does not go well.",
    "Another picture of the team in a practice round with another Code Ninjas team. The team members worked together to connect the robot components to the robot base and position the robot in its correct, precise starting location under a set time constraint.",
    "A screenshot of the team's schedule for the qualifying tournament. In the beginning of the qualifying tournament, our team did a practice robot game round and presented the innovation project to the judges. Then, the team completed four official robot game rounds. Although they did not win the tournament, they were happy to be placed 16th out of 28 teams.",
    "A picture of the team setting up their robot in preparation for their first robot game round in the qualifying tournament. The team was split into teams of four with some members in either side of the table.",
    "Another picture of the team setting up their robot in preparation for their second robot game round in the qualifying tournament. We did a different rotation of the group doing the robot game round to ensure everyone gets a turn participating in robot game rounds. We had two members on each side of the table so they can work together to attach the robot components on the robot base and position the robot quickly during the robot run.",
  ]
  const book4ImgDesc = [
    "The habitat diorama of an ocean habitat that I created to set my expectations for the habitat project. I made my diorama as detailed as possible so students can understand what each object represent in the diorama. In addition, I made sure my diorama meets all the requirements (e.g., there are at least five labelled animals and three labelled plants) so the students can use my diorama as an example of a level 4 project. I also used as many different materials as possible to create my diorama and organisms to encourage students to be creative in their diorama, in terms of what material to use and how to make an organism or object.",
    "On top of my habitat diorama, I taped a labelled drawing of my food web to show students an example of a food web containing animals and plants in my diorama. I made sure to arrange the food web so I could easily categorize and label each organism as a producer, primary consumer, secondary consumer, tertiary consumer, apex predator, or decomposer.",
    "I broke down the requirements and tasks for building the diorama into smaller manageable tasks to be used as the objective/goal for a work period spread throughout two weeks. I created a checklist based on the requirements/tasks so the students can self-evaluate their work. Throughout the work periods, I updated the checklist with the objective task of that day.",
    "Group BA's first page of their worksheet for the habitat diorama project. Before building the diorama, I prompted the groups to research their chosen habitat (this group chose the ocean) and what organisms live in the habitat. I taught a mini lesson on how to research using the research prompts I provided. Through walks around the classroom, I made sure each group placed the correct organism in the correct category and the organism at the \"upper-level\" category eats an organism at the \"lower-level\" category (e.g., krill is a primary consumer that eats algae which is a producer). This made the next step (creating food chains) easier.",
    "Group BA's second page of their worksheet for the habitat diorama project. After my lesson on food chains, I demonstrated how to create my food chains from my sample diorama. Each student in their group created a food chain using an organism from each category in the table above. I clearly communicated the relationship of each organism in the food chain according to the arrows. As I walked around the classroom, I made sure to students are creating the food chains correctly and spot any mistakes or misconceptions (e.g., arrows pointing the opposite direction, organisms not in the correct order, wrong organism in the food chain).",
    "Group BA's third page of their worksheet for the habitat diorama project. I taught a lesson on food web and demonstrated how to create food web using the food chains from my sample diorama. Using the three food chains the groups created, they combined them together to create a food web.",
    "Group BA's completed ocean diorama project. As I circulate the classroom and supervise each group's work, I made sure they are using the tools safely, acting appropriately, using their time effectively, and constantly referring back to the requirement checklist. After a group says they are done, I ask them to self-evaluate their project to check if they completed all the requirements. For groups who are finished building their diorama early, I gave them extra tasks, such as adding decorations, creating extra animals and plants, drawing a good copy food web on their shoebox, and/or creating a poster that would guide them in their presentation. Group BA finished early so they decided to create more organisms, add drawings around their box, and create a poster.",
    "The top view of Group BA's habitat diorama. After they finished building their diorama earlier than the other groups, they added drawings around their box relating back to their chosen habitat.",
    "Group BA also created a poster showing their project name, member names, drawings of plants and animals in their food web, name of those organisms, and the category/level of each organism. Before give the class an option to create a poster if they finished early, I laid out the requirements for the poster and gave an example of a poster based on my sample diorama. In addition, I stated the advantages in creating a poster to give the groups a purpose in this task. I informed the class that the poster would guide them in their presentation because it contained all the information needed to present their diorama project: their chosen habitat, animals and plants from their food web/diorama, and category/level of each organism.",
    "Group EB's completed swamp diorama project. This diorama was used as a good example for creativity and attention to detail when assessing the diorama projects.",
    "The top view of Group EB's box, showing their food web. Their food web was well organized and well made, however they forgot to include their decomposer in their food web, which led to a lower grade level for the food web category.",
    "Group TOD's completed swamp diorama project. Like Group BA, they also finished building their diorama early. However, they did not put a lot of effort in their project. Initially, they only painted the inside of their box to depict the water environment of a swamp and used a single colour clay to create their unrecognizable organisms. I gave this group constructive feedback by asking them what features or characteristics of a swamp (e.g., Is there only water in a swamp?) and pointed out that the clay sculpture of the organisms do not look realistic (e.g., told the group to consider the shape and colour of the animal). As a result, they significantly improved their diorama by adding an area on top of their box to represent the land area of a swamp, added more decorations inside their diorama (e.g., rocks), and the snail sculpture resembles more like a real snail with more than one colour.",
    "A screenshot of the rubric for the habitat diorama project that I created and used to assess each group's diorama project and presentation. I marked the presentation section of the rubric and wrote comments regarding the presentation on the spot during each group's presentation. For groups who did not demonstrate an effective understanding of organism levels and food web during the presentation, I took the groups outside the classroom and verbally assessed each student by asking questions individually. For example, \"What type of category/level is this animal?\" or \"What is a primary consumer and how do they get energy?\". During prep and break, I marked the remaining sections of the rubric after a thorough inspection of each group's diorama, food chains, and food webs. After assessing all of the diorama projects, my associate teacher reviewed my markings and comments and found no problems with it.",
    "A student's completed exit ticket after a lesson on food chains. The exit ticket contains a section to test their understanding on the levels of organisms and another section to reflect their knowledge after the lesson. I organized and tracked all of the students' response to the exit ticket in a spreadsheet. Then, I looked for common mistakes, misconceptions, or confusions about food chains. I noticed the common misconception was the meaning of the arrows in food chains. Several students through the arrows represent an organism eating another organism, when the arrows actually represent the flow of energy from one organism to another, hence the question \"Why do the arrow's point the other way?\" In the next lesson, I created a mini lesson to address those misconceptions and mistakes.",
    "A student's completed exit ticket after a lesson on decomposition and adding with decomposition. Like the food chain exit ticket, I also tracked all of the students' response in a spreadsheet. Through this exit ticket, I observed which students needed more help with adding numbers with decomposition and the common mistakes when adding numbers with decomposition. This student understands how to add numbers with decomposition, however in the question 2128 + 135, they forgot to add another 100 due to not organizing their work. In the next day, I did a review and slowly demonstrated how to add with decomposition. I made sure to clearly articulate and write out the steps as students followed along.",
    "A screenshot of a slide from my math lesson showing mild, medium, spicy, and extreme questions. This independent practice allowed all students of various levels to participate because students could easily access all levels and choose their own questions based on their level, giving them a sense of agency. This also encourages students to try solving a \"harder\" level problem and feeling accomplished when they successfully completed a spicy or extreme problem.",
    "When my associate teacher was absent, he came me the opportunity to teach the class for the entire day under the supervision of the supply teacher (I usually do not teach the language period block). I got to teach the UFLI lesson 107 that day. The picture shows the page that I used to read out loud words that used the doubling rule -ed and -ing as students write down the said word on their whiteboards and hold it above their head.",
    "A UFLI check-up assessment that my associate teacher conducted every 2-3 weeks. I had several opportunities to conduct this assessment for a small group of students who missed the assessment. In this assessment, I slowly read out loud specific words and sentences as students write it down on their paper. Afterwards, I marked those assessments using the guidelines laid out by my associate teacher.",
    "During my practicum block, I had the opportunity to join my associate teacher in attending a Rewards training program that introduces the Rewards program and how to implement it in the lesson/class. During the training, they also talked about the ELAT Assessment to assess students' ability to encode words using their phonics knowledge.",
  ]

  useEffect(() => {
    getTextFile(`book${popUpIndex + 1}.txt`).then((res) => {
      setPopUpContent(res)
    })
  }, [popUpIndex]);

  async function getTextFile(filepath) {
    const res = await fetch(`./experience-text/${filepath}`);
    if (!res.ok) {
      console.log("error, didn't work")
    }
    return res.text();
  }

  function handleLeftClick() {
    if (currImg === 0) return;
    console.log(currImg - 1)
    setCurrImg(currImg - 1)
    setFirstOpenPopUp(false)
  }

  function handleRightClick() {
    if (currImg === totalBookImgs[popUpIndex] - 1) return;
    setCurrImg(currImg + 1)
    setFirstOpenPopUp(false)
  }

  function handleVideoError(element) {
    let parent = document.getElementById("video")
    parent.style.display = "none"
    element.style.display = "none"
  }

  function handleImgError(element) {
    element.style.display = "none"
  }

  const Carousel = () => (
    <>
    {totalBookImgs[popUpIndex] > 0 && (
      <div className="w-full h-fit my-5 flex flex-col gap-2 items-center">
        <div className="w-3/4 h-fit flex gap-2 justify-center items-center">
          <span className={`material-symbols-outlined text-[#2f544b] ${currImg === 0 ? "cursor-not-allowed" : "cursor-pointer hover:text-amber-50"}`} onClick={() => handleLeftClick()}>chevron_left</span>
          <img width={400} height={250} src={`${portfoliourl}/book${popUpIndex + 1}-imgs/${currImg}.jpg`} className="max-h-[420px] w-auto" onError={(error) => { handleImgError(error.target) }}/>
          <video id="video" autoPlay loop muted width="300" height="300" className="max-h-[420px] w-auto" onError={(error) => { handleVideoError(error.target) }}>
            <source src={`./book${popUpIndex + 1}-imgs/${currImg}.mp4`} type="video/mp4"/>
          </video>
          <span className={`material-symbols-outlined text-[#2f544b] ${currImg === totalBookImgs[popUpIndex] - 1 ? "cursor-not-allowed" : "cursor-pointer hover:text-amber-50"}`} onClick={() => handleRightClick()}>chevron_right</span>
        </div>
        <p className="w-6/7 !text-[15px] font-medium">{imgDescList[currImg]}</p>
      </div>
    )}</>
  );

  const PopUp = ({ index }) => (
    <>
    {!closePopUp && (
      <div className={`bg-[#4f8276] text-amber-50 border-[#2f544b] border-2 w-3/4 lg:w-1/2 h-6/7 absolute z-2 flex flex-row-reverse items-start p-5 rounded-md ${!closePopUp && firstOpenPopUp ? "animate-fade-in" : ""}`}>
        <span className="material-symbols-outlined w-fit h-fit cursor-pointer text-[#2f544b] hover:text-amber-50" onClick={() => setClosePopUp(true)}>close</span>
        <div className="w-full h-full">
          {/* Content */}
          <h3 className="!font-extrabold">{timeline[index]}</h3>
          <div className="max-h-10/12 overflow-y-auto scrollbar-thin scrollbar-thumb-[#2f544b] absolute pr-2 mr-3 mt-3 whitespace-pre-wrap">
            {totalBookImgs[popUpIndex] > 0 && (
              <h4 className="!font-bold text-lg">Images and videos from this experience:</h4>
            )}
            <Carousel></Carousel>
            <h4 className={`!font-bold text-lg ${totalBookImgs[popUpIndex] > 0 ? "mt-8" : "mt-3"}`}>About this experience:</h4>
            <p>{popUpContent}</p>
          </div>
        </div>
      </div>
    )}</>
  );

  return (
    // minimum height for nav bar is 3.5rem based on tailwind css 'min-h-14'
    <div style={{ backgroundImage: `url('${portfoliourl}/pink-striped-wallpaper.png')` }} className="w-screen h-[calc(100svh-3.5rem)] flex justify-center items-center">
      {/* CSS link to Google font icon for close icon in PopUp component */}
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0" />
      
      <div className="bg-[#4f8276] text-amber-50 border-[#2f544b] border-2 rounded-md w-fit h-fit p-3 absolute top-20 z-2 animate-fade-in-out">
        <p>Click on a book for more details on my experience</p>
      </div>
      <PopUp index={popUpIndex}></PopUp>
      <div style={{ backgroundImage: `url('${portfoliourl}/shelf.png')` }} className="self-center w-[1000px] h-[400px] mt-20 pb-20 px-40 bg-cover bg-bottom bg-no-repeat flex flex-nowrap">
        {timeline.map((experience, index) => (
          <div key={index} className={`${index === 0 || index === 8 ? "book-end" : ""} tooltip`}>
            <span className="tooltiptext">{experience}</span>
            <img src={`${portfoliourl}/book${index + 1}.png`} width={80} height={200} className="w-[100%] h-[100%]"
              onClick={() => {
                setPopUpIndex(index);
                setClosePopUp(false);
                setCurrImg(0);
                setFirstOpenPopUp(true)
                if (index === 0) setImgDescList(book1ImgDesc)
                else if (index === 1) setImgDescList(book2ImgDesc)
                else if (index === 2) setImgDescList(book3ImgDesc)
                else if (index === 3) setImgDescList(book4ImgDesc)
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
