import React from "react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

const Showcase = () => {
  return (
    <section
      className={
        "container min-h-[80vh] pb-32 v-stack lg:h-stack items-center justify-between space-y-20 lg:space-y-0 lg:space-x-10"
      }
    >
      <section className={"grow v-stack items-start justify-center space-y-6"}>
        <h2 className={"h2 lg:text-7xl"}>
          The most Intriguing SPACE for{" "}
          <span className={"h2 lg:text-7xl text-primary"}>Web3</span> Gaming and
          Entertainment
        </h2>
        <h3 className={"h3"}>
          Experience the new frontier of gaming, metaverse and awesome content
        </h3>
        <Button size={"lg"} className={"font-semibold"}>
          Join the waitlist
        </Button>
      </section>
      <aside>
        <Image src={"/showcase.png"} width={500} height={500} alt={"app"} />
      </aside>
    </section>
  );
};

export default Showcase;
