import type {NextConfig} from "next";
const repo="/_dev_Microsoft_SoftwareEngineerII_200031807";
const pages=process.env.GITHUB_ACTIONS==="true";
const nextConfig:NextConfig={output:"export",images:{unoptimized:true},trailingSlash:true,basePath:pages?repo:"",assetPrefix:pages?repo:""};
export default nextConfig;
