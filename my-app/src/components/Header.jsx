import Button from "./Button";
import car from "../assets/headerCarOne.png";

export default function Header(){


    return (
        <div className="pt-[100px] flex justify-center items-center flex-col h-screen bg-blend-multiply bg-slate-400 bg-[url(./assets/bg.jpg)] bg-cover bg-center">
        <div className="bg-blur flex flex-row justify-center items-center">
           <div className="w-1/2  flex justify-center items-center flex-col">
           <h1 className="headerFont text-6xl text-shadow-lg p-3">DODGE CHALLENGER SRT</h1>
             <h1 className="text-3xl text-shadow-lg p-3">NO LIMITS. JUST SPEED.</h1>
            <div className="mt-5">
                <Button design="inline-block border border-red-600 bg-red-600 pt-1 pb-1 pl-5 pr-5 box-shadow-sm cursor-pointer hover:bg-red-700 hover:border-red-700 transform transition duration-300 ease-in-out hover:scale-105" value="Learn More" link="#"/>
            </div>
           </div>
           <div className="w-1/2 flex flex-col justify-center items-center">
           <img src={car} alt="" className="car z-0"/>
           <div className="pt-5">
            <div className="grid grid-cols-3 gap-x-5">
            <div className="col-span-1 flex flex-col justify-center items-center">
                <h1 className="text-xl">Base Price</h1>
                <h1 className="font-semibold pt-2 text-3xl">$ 20,000</h1>
            </div>
            <div className="col-span-1 flex flex-col justify-center items-center">
                <h1 className="text-xl">Power</h1>
                <h1 className="font-semibold pt-2 text-3xl">807 hp</h1>
            </div>
            <div className="col-span-1 flex flex-col justify-center items-center">
                <h1 className="text-xl">Top Speed</h1>
                <h1 className="font-semibold pt-2 text-3xl">Up to 203mph</h1>
            </div>
        </div>
         </div></div>
        </div>
         
        </div>
    )
}