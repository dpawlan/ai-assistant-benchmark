import WrappedApp from '@/components/wrapped/WrappedApp';
export default async function Page({params}:{params:Promise<{id:string}>}){return <WrappedApp publicId={(await params).id}/>;}
