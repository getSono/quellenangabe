import { getAllProjects } from "@/lib/mdx";
import ProjectList from "@/components/ProjectList";

export default function Home() {
  const projects = getAllProjects();

  return <ProjectList projects={projects} />;
}
