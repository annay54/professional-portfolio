import "./style.css"

export default function Experience() {

  return (
    // minimum height for nav bar is 3.5rem based on tailwind css 'min-h-14'
    <div className="w-screen h-[calc(100svh-3.5rem)] bg-[url('/pink-striped-wallpaper.png')] flex justify-center items-center">
      {/* <img src="/shelf.png" width={1000} height={250} className="self-center"/> */}
      <div className="self-center w-[1000px] h-[400px] mt-20 pb-20 px-40 bg-cover bg-bottom bg-no-repeat bg-[url(/shelf.png)] flex flex-nowrap">
        <div className="book-end tooltip">
          <span className="tooltiptext">Code Ninjas Coding Instructor</span>
          <img src="/book1.png" width={80} height={200} className="w-[100%] h-[100%]"/>
        </div>
        <div className="tooltip">
          <span className="tooltiptext">Code Ninjas Summer Camp Instructor</span>
          <img src="/book2.png" width={80} height={200} className="w-[100%] h-[100%]"/>
        </div>
        <div className="tooltip">
          <span className="tooltiptext">Code Ninjas FIRST LEGO Robotics Coach</span>
          <img src="/book3.png" width={80} height={200} className="w-[100%] h-[100%]"/>
        </div>
        <div className="tooltip">
          <span className="tooltiptext">BEd Practicum Block 1</span>
          <img src="/book4.png" width={80} height={200} className="w-[100%] h-[100%]"/>
        </div>
        <div className="tooltip">
          <span className="tooltiptext">BEd Practicum Block 2</span>
          <img src="/book5.png" width={80} height={200} className="w-[100%] h-[100%]"/>
        </div>
        <div className="tooltip">
          <span className="tooltiptext">Student Experiential Education Placement @ Innovation Hub </span>
          <img src="/book6.png" width={80} height={200} className="w-[100%] h-[100%]"/>
        </div>
        <div className="tooltip">
          <span className="tooltiptext">Japan International Alternative Placement</span>
          <img src="/book7.png" width={80} height={200} className="w-[100%] h-[100%]"/>
        </div>
        <div className="tooltip">
          <span className="tooltiptext">BEd Practicum Block 3</span>
          <img src="/book8.png" width={80} height={200} className="w-[100%] h-[100%]"/>
        </div>
        <div className="book-end tooltip">
          <span className="tooltiptext">BEd Practicum Block 4</span>
          <img src="/book9.png" width={80} height={200} className="w-[100%] h-[100%]"/>
        </div>
      </div>
    </div>
  );
}
