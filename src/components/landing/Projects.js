import { Link } from "next-view-transitions";

import { getAllProjects } from "@/lib/projects";

import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import ProjectList from "../projects/ProjectList";
import { Button } from "../ui/button";

const Projects = () => {
  const projects = getAllProjects().filter((project) => project.showOnHome);

  return (
    <Container className={"mt-20 px-5"}>
      <SectionHeading subHeading={"Featured"} heading={"Projects"} />

      <ProjectList className="mt-8" projects={projects} />
      <div className="mt-8 flex justify-center">
        <Button variant={"outline"}>
          <Link href={"/projects"}>Show all projects</Link>
        </Button>
      </div>
    </Container>
  );
};

export default Projects;
