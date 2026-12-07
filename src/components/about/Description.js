"use client";
import Image from "next/image";

import Container from "../common/Container";
import { Separator } from "../ui/separator";

const Description = () => {
  return (
    <Container className={"py-16 md:py-20"}>
      <div className="flex flex-col items-center justify-center gap-8 md:flex-row">
        <div className="border-secondary/20 w-full max-w-xs shrink-0 rounded-2xl border p-2 shadow-[inset_0_0_5px_1px_rgba(0,0,0,0.1)] dark:shadow-[inset_0_0_5px_2px_rgba(255,255,255,0.1)]">
          <Image
            src={"/assets/aadil.jpg?v=2"}
            width={683}
            height={1024}
            alt="Mohd Adil"
            className="h-auto w-full rounded-xl object-contain"
          />
        </div>

        <div className="flex w-full flex-col gap-6 text-justify text-lg md:w-3/4 md:pl-6">
          <p className="text-secondary">
            <span className="text-primary dark:text-white">
              I’m Mohd Adil, a Senior Software Engineer with five years of
              experience in Java enterprise development.
            </span>{" "}
            I build scalable backend systems and RESTful APIs using Core Java,
            Spring Boot, JPA/Hibernate, SQL, and microservices.
          </p>

          <p className="text-secondary">
            <span className="text-primary dark:text-white">
              My work spans government and healthcare platforms, including loan
              management, subsidy processing, and patient workflows.
            </span>{" "}
            I focus on clean architecture, performance optimization,
            maintainable code, and reliable data workflows.
          </p>

          <p className="text-secondary">
            <span className="text-primary dark:text-white">
              I also work across the delivery stack with ReactJS and AWS.
            </span>{" "}
            From database migrations and automated jobs to dashboards and API
            integrations, I deliver complete, production-ready solutions.
          </p>
        </div>
      </div>

      <div className="py-10">
        <h2 className="text-primary text-3xl font-semibold dark:text-white">
          Mohd Adil
        </h2>
        <p className="text-secondary text-sm">
          Full-Stack Java Developer - Noida, India
        </p>
      </div>
      <Separator className={"mt-5"} />
    </Container>
  );
};

export default Description;
