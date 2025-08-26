import logo from "../assets/hellcatLogo.png";

export default function Navbar() {
    return (
        <>
        <div className="z-10 fixed top-0 right-0 left-0 flex justify-end items-center flex-row p-5 bg-black">
            <h3 className="w-1/2 pl-10"><img src={logo} alt="" className="w-10" /></h3>
            <div className="w-1/2 flex flex-row justify-end pr-10">
                <h3 className="cursor-pointer transition duration-100 hover:text-red-700 hover:underline pl-2 pr-2"><a href="#about">About</a></h3>
                <h3 className="cursor-pointer transition duration-100 hover:text-red-700 hover:underline pl-2 pr-2">Contact</h3>
                <h3 className="cursor-pointer transition duration-100 hover:text-red-700 hover:underline pl-2 pr-2">FAQ</h3>
            </div>
        </div>
        </>
    )
}