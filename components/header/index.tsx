import React from "react";
import Link from "next/link";
import Image from "next/image";
import {Button} from "@/components/ui/button";
import {ChevronDown} from "lucide-react";

const Header = () => {
    return (
        <header className={"px-10 py-5"}>
            <nav className={"h-stack items-center justify-between"}>
                <Link href={"/"}>
                    <Image
                        src={"/logo.png"}
                        alt={"joystick labs"}
                        width={150}
                        height={50}
                    />
                </Link>

                <ul
                    className={"text-white h-stack space-x-10 items-center font-semibold"}
                >
                    <li>
                        <Link
                            className={"hover:text-primary transition-colors"}
                            title={"Joystick Labs"}
                            href={"/"}
                        >
                            Home
                        </Link>
                    </li>
                    <li>
                        <Link
                            className={"hover:text-primary transition-colors"}
                            href={"#!"}
                        >
                            <div className={'h-stack items-center space-x-2'}>
                                <span>Resources</span> <ChevronDown/>
                            </div>
                        </Link>
                    </li>
                    <li>
                        <Link
                            className={"hover:text-primary transition-colors"}
                            title={"Ecosystem - Joystick Labs"}
                            href={"/ecosystem"}
                        >
                            Ecosystem
                        </Link>
                    </li>
                </ul>

                <Link href={"#!"}>
                    <Button>Launch App</Button>
                </Link>
            </nav>
        </header>
    );
};

export default Header;
