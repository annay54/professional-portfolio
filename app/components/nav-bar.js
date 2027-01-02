import { portfoliourl } from "../portfoliourl";

export default function NavBar() {
  return (
    <div className="w-full min-h-14 h-fit flex justify-between">
      <a href={`${portfoliourl}`}><h2 className="cursive mx-12 text-secondary">Anna Ye</h2></a>
      <div className="flex items-center mx-8 justify-evenly">
        <a href="about-me"><p className="border-r-1 border-black px-4 py-1 hover:!font-bold hover:text-secondary">About Me</p></a>
        <a href="professional-growth"><p className="w-fit border-r-1 border-black px-4 py-1 hover:!font-bold hover:text-secondary">Professional Growth</p></a>
        <a href="experience"><p className="px-4 py-1 hover:!font-bold hover:text-secondary">Experiences</p></a>
      </div>
    </div>
  );
}
