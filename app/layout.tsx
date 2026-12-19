import "./globals.css";import {Header,Footer} from "../components/ui";import {Inter} from "next/font/google";
const inter=Inter({subsets:["latin"],variable:"--font-inter"});
export const metadata={title:"Pristine Eye Care — Prime sight. Your style.",description:"Comprehensive eye exams, glaucoma screening, contact lens fitting and frames in Rumuola, Port Harcourt."};
export default function Root({children}:{children:React.ReactNode}){return(<html lang="en" className={inter.variable}><body><Header/><main>{children}</main><Footer/></body></html>)}
