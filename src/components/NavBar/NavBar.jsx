import { Menu } from "lucide-react";
import Link from "./Link";

const navLinks = [
    {
        id: 1,
        name: "Home",
        path: "/",
    },
    {
        id: 2,
        name: "About",
        path: "/about",
    },
    {
        id: 3,
        name: "Services",
        path: "/services",
    },
    {
        id: 4,
        name: "Blog",
        path: "/blog",
    },
    {
        id: 5,
        name: "Contact",
        path: "/contact",
    },
];

const NavBar = () => {
    return (
        <nav className="flex justify-between mx-6">
            <span className="flex gap-2">
                <Menu className="md:hidden"></Menu>
                <h3>My Navber</h3>
            </span>


            <ul className="flex gap-10">
                {
                    navLinks.map(navLink => <Link key={navLink.id} navLink={navLink}></Link>)
                }
            </ul>

            {/* <ul className="flex gap-10">
                {
                    navLinks.map(navLink => <li><a href={navLink.path}>{navLink.name}</a></li>)
                }
            </ul> */}

            {/* <ul className="flex gap-20">
                <li><a href="/about">About</a></li>
                <li><a href="/">Home</a></li>
                <li><a href="/blog">Blog</a></li>
            </ul> */}

            <button>Sign In</button>
        </nav>
    );
};

export default NavBar;