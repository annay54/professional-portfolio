import { portfoliourl } from "../portfoliourl";

export default function ProfessionalGrowth() {
  const Photo = ({ picture, title, description }) => (
    <div className="w-6/7 lg:w-3/5 h-fit bg-white border-black border-1 px-10 py-5 relative flex flex-col gap-3 items-center">
      <div className="w-40 h-10 bg-[#F2AA72] absolute bottom-full -mb-5"></div>
      <img width={100} height={100} src={`${portfoliourl}/book1.png`}/>
      <h3 className="!text-[1.2rem] !font-bold">Artifact: {title}</h3>
      <p>{description}</p>
    </div>
  );

  const Text = ({ position, colour, title, paragraph }) => (
    <div style={{ backgroundColor: colour }} className="w-full h-fit px-15 py-5">
      <div className={`w-35 h-10 bg-[#F2AA72] absolute -mt-5 ${position === "left" ? "-rotate-35 left-1 md:left-6 lg:left-10" : "rotate-35 right-1 md:right-6 lg:right-10 -ml-5"}`}></div>
      <h3 className="mb-3">{title}</h3>
      <p>{paragraph}</p>
      {/* <div className="w-35 h-10 bg-amber-800 -rotate-35 absolute left-3/5 -mt-6 -ml-3"></div> */}
      <div className={`w-35 h-10 bg-[#F2AA72] absolute -mt-5 ${position === "left" ? "-rotate-35 right-0 md:right-6 lg:left-3/5 -ml-5" : "rotate-35 left-0 md:left-5 lg:left-auto lg:right-3/5 -mr-4"}`}></div>
    </div>
  );

  return (
    <div style={{ backgroundImage: `url('${portfoliourl}/line-paper.png')` }} className="w-full min-h-screen bg-contain flex flex-col">
      <div className="w-full h-fit pt-20 flex flex-col items-center lg:items-start">
        <div className="w-6/7 lg:w-3/5 h-fit lg:mx-20">
          <Text position={"left"} colour={"#F1C8C2"} title={"Commitment to Students and Student Learning"} paragraph={"sdfkljsdkmvnb asdn askdla"}></Text>
          <div className="w-full h-fit flex flex-col md:flex-row gap-15 md:gap-8 items-center justify-center my-16">
            <Photo picture={""} title={""} description={"asdasdasd"}></Photo>
            <Photo picture={""} title={""} description={"asdasdasd"}></Photo>
          </div>
        </div>
      </div>
      <div className="w-full h-fit flex flex-col items-center lg:items-end">
        <div className="w-6/7 lg:w-3/5 h-fit lg:mx-20">
          <Text position={"right"} colour={"#F5847F"} title={"Collaborative Professional Relationships"} paragraph={"sdfkljsdkmvnb asdn askdla"}></Text>
          <div className="w-full h-fit flex flex-col md:flex-row gap-15 md:gap-8 items-center justify-center my-16">
            <Photo picture={""} title={""} description={"asdasdasd"}></Photo>
            <Photo picture={""} title={""} description={"asdasdasd"}></Photo>
          </div>
        </div>
      </div>
      <div className="w-full h-fit flex flex-col items-center lg:items-start">
        <div className="w-6/7 lg:w-3/5 h-fit lg:mx-20">
          <Text position={"left"} colour={"#F1C8C2"} title={"Commitment to Truth and Reconciliation"} paragraph={"sdfkljsdkmvnb asdn askdla"}></Text>
          <div className="w-full h-fit flex flex-col md:flex-row gap-15 md:gap-8 items-center justify-center my-16">
            <Photo picture={""} title={""} description={"asdasdasd"}></Photo>
            <Photo picture={""} title={""} description={"asdasdasd"}></Photo>
          </div>
        </div>
      </div>
      <div className="w-full h-fit flex flex-col items-center lg:items-end">
        <div className="w-6/7 lg:w-3/5 h-fit lg:mx-20">
          <Text position={"right"} colour={"#F5847F"} title={"Knowledge-Informed Professional Practice"} paragraph={"sdfkljsdkmvnb asdn askdla"}></Text>
          <div className="w-full h-fit flex flex-col md:flex-row gap-15 md:gap-8 items-center justify-center my-16">
            <Photo picture={""} title={""} description={"asdasdasd"}></Photo>
            <Photo picture={""} title={""} description={"asdasdasd"}></Photo>
          </div>
        </div>
      </div>
      <div className="w-full h-fit flex flex-col items-center lg:items-start">
        <div className="w-6/7 h-fit lg:w-3/5 lg:mx-20">
          <Text position={"left"} colour={"#F1C8C2"} title={"Professional Competencies"} paragraph={"sdfkljsdkmvnb asdn askdla"}></Text>
          <div className="w-full h-fit flex flex-col md:flex-row gap-15 md:gap-8 items-center justify-center my-16">
            <Photo picture={""} title={""} description={"asdasdasd"}></Photo>
            <Photo picture={""} title={""} description={"asdasdasd"}></Photo>
          </div>
        </div>
      </div>
    </div>
  );
}
