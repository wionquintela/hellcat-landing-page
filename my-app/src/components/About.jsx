import car from "../assets/aboutCar.jpg";

export default function About() {
    return (
        <div className="h-3/4 pt-10 pb-10 bg-slate " id="about">
        <div className="">
            <div className="text-center pb-5">
                <h1 className="flex flex-row text-6xl text-shadow-lg p-3 justify-center items-center">ABOUT THE <span className="pl-3 text-red-700 italic">WHIP</span></h1>
            </div>
            <div className="flex flex-row justify-center items-center">
            <div className="w-fit flex justify-center items-center ">
                <img src={car} className="h-[300px] m-5 border border-white border-7"/>
            </div>
            <div className="w-1/2 flex">
            <div>
                <h1 className="font-semibold text-2xl pt-2 pb-2 paragraph">The Dodge Hellcat delivers extreme power and precise engineering for unmatched performance.</h1>
                <p className="pl-1 pt-2 pb-2 paragraph">The Dodge Hellcat is more than just muscle — it’s a full-blown powerhouse engineered for those who crave speed, sound, and presence. With its supercharged V8 growl, widebody stance, and aggressive lines, the Hellcat commands attention before it even starts. It blends raw performance with modern tech, delivering a driving experience that feels brutal yet refined.</p>
                <div className="paragraph">
                    <ul>
                        <li className="pl-2 pt-1 pb-1"><span style={{color: "red"}}><i className="fa-solid fa-gear pr-2"></i></span> Supercharged 6.2L HEMI V8</li>
                        <li className="pl-2 pt-1 pb-1"><span style={{color: "red"}}><i className="fa-solid fa-gear pr-2"></i></span> 0-60 in just 3.4 seconds</li>
                        <li className="pl-2 pt-1 pb-1"><span style={{color: "red"}}><i className="fa-solid fa-gear pr-2"></i></span> Bold design, widebody optional</li>
                    </ul>
                </div>
                </div>
            </div>
        </div>
        </div>
        </div>
    )
}