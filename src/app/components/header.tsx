
import Link from "next/link";
export const Navbar=() =>{
    return (
        <div className="navbar">
            <div className="logo">My Website</div>
            <ul className="list">
             <Link href={"/"}> <li>Home</li></Link>
                <Link href={"../components/about.tsx"}><li>About Me</li></Link>
                <Link href={"../components/contact.tsx"}><li>Contact</li></Link>
                <Link href={"../components/service.tsx"}><li>Services</li></Link>
            </ul>
            </div>
      
    );
}
export default Navbar;