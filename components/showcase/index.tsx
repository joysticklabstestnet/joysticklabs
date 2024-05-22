import React from "react";
import Header from "@/components/header";
import {Button} from "@/components/ui/button";

const Showcase = () => {
    return (
        <section
            className={
                "bg-home-showcase bg-no-repeat bg-cover w-full relative min-h-screen"
            }
        >
            <div
                className={
                    "top-0 left-0 right-0 bottom-0 absolute bg-neutral-950/60 v-stack"
                }
            >
                <Header/>
                <section
                    className={
                        "container grow v-stack items-center justify-center space-y-4"
                    }
                >
                    <h1 className={"h1 text-white text-7xl text-center"}>
                        The most Intriguing SPACE for{" "}
                        <span className={"h1 text-7xl text-primary"}>Web3</span> Gaming and
                        Entertainment
                    </h1>
                    <h3 className={"text-white h3"}>
                        Experience the new frontier of gaming, metaverse and awesome content
                    </h3>
                    <Button size={'lg'} className={'font-semibold'}>Join the waitlist</Button>
                </section>
            </div>
        </section>
    );
};

export default Showcase;
