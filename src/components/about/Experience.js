import React from "react";

import { experience } from "@/config/About";

import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";

const Experience = () => {
  return (
    <Container className={"md:py-5"}>
      <SectionHeading subHeading={"Featured"} heading={"Experience"} />

      <div className="flex flex-col gap-10 pt-10">
        {experience.map((item) => (
          <div
            className="border-border/60 flex flex-col items-baseline border-b pb-10 lg:flex-row"
            key={`${item.period}-${item.company}`}
          >
            <div className="w-full lg:w-1/4">
              <p className="text-secondary">{item.period}</p>
            </div>
            <div className="flex flex-col gap-2">
              <h2 className="text-2xl font-semibold">{item.job}</h2>
              <h3 className="text-base font-semibold">{item.company}</h3>
              <ul className="ml-7 flex list-disc flex-col gap-2 lg:text-justify">
                {item.points.map((point, idx) => (
                  <li className="text-secondary" key={idx}>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </Container>
  );
};

export default Experience;
