import { getProjects } from "@/lib/sanity";
import HomeClient from "./home-client";

export const revalidate = 60;

export default async function Home() {
  const projects = await getProjects();
  return <HomeClient projects={projects} />;
}
