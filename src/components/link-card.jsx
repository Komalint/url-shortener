import React from 'react'
import { Link } from 'react-router-dom'
import { Button } from './ui/button'
import { Copy, Download, Trash } from 'lucide-react'
import useFetch from '@/hooks/use-fetch'
import { deleteUrl } from '@/db/apiUrls'
import { BeatLoader } from 'react-spinners'
//import { useToast } from "@/components/ui/use-toast"

const LinkCard = ({url , fetchUrls}) => {

        //     const { toast } = useToast()

        // const handleCopy = () => {
        //     navigator.clipboard.writeText(`https://brevit.in/${url?.short_url}`)
        //     toast({
        //     title: "Copied!",
        //     description: "Link copied to clipboard ✅",
        //     })
        // }
    


    const downloadQr = () => {
        const imageUrl = url?.qr;
        const fileName = url?.title;

        const anchor = document.createElement("a");
        anchor.href = imageUrl;
        anchor.download = fileName;

        document.body.appendChild(anchor);

        anchor.click();

        document.body.removeChild(anchor);
    };

    const {loading : loadingdelete, fn: fnDelete} = useFetch(deleteUrl, url?.id)

    

  return (
    <div className=' flex flex-col md:flex-row gap-5 border p-4 bg-gray-950 rounded-lg' >
      <img 
      src={url?.qr} 
      alt="qr code"
      className=' h-32 w-32 object-contain ring-4 ring-[#D4AF37] self-start' />

      <Link to={`/link/${url?.id}`} className=' flex flex-col flex-1' >
        
        <span className=' text-2xl font-extrabold hover:underline cursor-pointer'>{url?.title}</span>
        <span className=' text-xl font-bold hover:underline cursor-pointer text-[#D4AF37]'>
            https://brevit.in/{url?.custom_url ? url?.custom_url : url.short_url}
        </span>
        <span className=' flex items-center gap-1 hover:underline cursor-pointer '>
            {url?.original_url}
        </span>
        <span className=' flex items-end text-gray-400 font-extralight text-sm flex-1 '>
            {new Date(url?.created_at).toLocaleString()}
        </span>
       
      </Link>

      <div className='flex gap-2'>
        <Button variant="ghost" 
        onClick={() => navigator.clipboard.writeText(`https://brevit.in/${url?.short_url}`)}>
            <Copy/>
        </Button>
        <Button variant="ghost" onClick={downloadQr}>
            <Download/>
        </Button>
        <Button variant="ghost" onClick={() => fnDelete().then( () => fetchUrls())}>
            {loadingdelete ? <BeatLoader size={5} color='white'/> :<Trash/>}
        </Button>
      </div>
    </div>
  )
}

export default LinkCard
