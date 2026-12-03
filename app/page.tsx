import PageSections from "@/components/pageSections";
import Courses from "./courses/page";
import { auth } from "@/auth";

export default async function Home() {

  const session = await auth()
 
    
  return (
    <div className="">
      
     <PageSections/>
     <Courses/>

    </div>
  );
}
