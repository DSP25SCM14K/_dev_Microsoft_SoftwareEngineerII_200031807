import type {Metadata} from "next";
import "./globals.css";
export const metadata:Metadata={
 metadataBase:new URL("https://dsp25scm14k.github.io/_dev_Microsoft_SoftwareEngineerII_200031807/"),
 title:"Dev Kumar — Software Engineer II, Distributed Cloud Systems",
 description:"High-throughput Azure ingestion, distributed resource queries, database internals, and operationally reliable cloud services.",
 openGraph:{title:"Dev Kumar — Software Engineer II, Distributed Cloud Systems",description:"Every resource. Queryable at scale.",images:[{url:"resource-graph-social.png",width:1536,height:864}]},
 twitter:{card:"summary_large_image",title:"Dev Kumar — Software Engineer II, Distributed Cloud Systems",description:"Every resource. Queryable at scale.",images:["resource-graph-social.png"]},
 icons:{icon:"favicon.svg",shortcut:"favicon.svg"}
};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
