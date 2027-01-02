
export default function Home() {
  return (
    // minimum height for nav bar is 3.5rem based on tailwind css 'min-h-14'
    <div className="w-full h-fit min-h-[calc(100svh-3.5rem)] flex flex-col gap-6 px-8 py-12 bg-yellow-200">
      <h2>Welcome to my Professional Portfolio!</h2>
      <p>
        To whom it may concern,
        <br/><br/>
        Hello, my name is Anna Ye. I am currently a teacher candidate at Wilfrid Laurier University, expecting to graduate in 2028. 
        Before enrolling to the Bachelor of Education program at Wilfrid Laurier University, I graduated with a Honours Bachelor of Science 
        degree in Computer Science for my undergraduate program in the University of Toronto. Shortly after I graduated from 
        University of Toronto, I worked a little over a year teaching children coding and technology programs at Code Ninjas. 
        <br/><br/>
        I created this website to showcase my professional portfolio as a way to represent my background and skills. My professional 
        portfolio captures who I am as an emerging educator, my personal professional growth, and commitment and passion for 
        teaching, backed with artifacts as evidence to showcase my skills and experience. This portfolio reflects my journey in 
        teaching so far, as well as my dedication to learning and improving myself as an educator in order to foster a learning 
        environment that is safe, supportive, inclusive, and engaging for a class of diverse students.
        <br/><br/>
        Best regards,
      </p>
      <p style={{"font-family": "Lucida Handwriting", "font-size": "1.5rem"}}>Anna Ye</p>
    </div>
  );
}
