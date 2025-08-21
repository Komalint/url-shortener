import React, { useState } from 'react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

const Landing = () => {

    const [longUrl, setLongUrl] = useState();
    const navigate = useNavigate()
    const handleShorten = (e)=> {
        e.preventDefault();
        if(longUrl)navigate(`/auth?createNew=${longUrl}`)
    };

  return (

    <div className='flex flex-col items-center'>

       <h2 className=' my-10 sm:leading-18 sm:my-16 text-3xl sm:text-6xl lg:text-7xl text-white text-center font-extrabold'>
           Zero clutter, pure  <br/> magic🔗your only link <br/>shortener! 👇
       </h2>

       <form className=' flex flex-col sm:h-14 sm:flex-row w-full gap-2 md:w-3/4' onSubmit={handleShorten}>

        <Input className="h-full flex-1 p-3" type="url"  
            value={longUrl} onChange={(e)=> setLongUrl(e.target.value)}  />

        <Button className="h-full" type="submit" variant="destructive"> Shorten❕</Button>

       </form>

       <img src="Banner.png" className=' w-full my-16 md:px-14 ' alt="" />


        <Accordion type="multiple" collapsible className="w-full md:px-14">
            <AccordionItem value="item-1">
            <AccordionTrigger>What is a URL shortener?</AccordionTrigger>
            <AccordionContent>
             A URL shortener is a tool that takes a long web address and converts it into a shorter, more manageable link that’s easier to share and remember.
            </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2">
            <AccordionTrigger>How does your URL shortener work?</AccordionTrigger>
            <AccordionContent>
             Simply paste your long link into the input box, click “Shorten,” and you’ll instantly get a compact link you can share anywhere.
            </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3">
            <AccordionTrigger>Is it free to use?</AccordionTrigger>
            <AccordionContent>
             Yes! Our basic link shortening service is completely free for everyone.
            </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4">
            <AccordionTrigger>Can I track clicks on my shortened links?</AccordionTrigger>
            <AccordionContent>
             Yes, our platform offers built-in analytics so you can see how many clicks your link gets, where they’re coming from, and more.
            </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-5">
            <AccordionTrigger>Will my shortened links expire, and are they safe?</AccordionTrigger>
            <AccordionContent>
             No, your links will stay active unless you choose to delete them, and we scan every link for malicious content and phishing attempts to ensure safety.
            </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-6">
            <AccordionTrigger>Can I customize my shortened link?</AccordionTrigger>
            <AccordionContent>
            Yes, you can choose your own custom alias for a more branded and memorable link.
            </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-7">
            <AccordionTrigger>Can I edit a shortened link after creating it, and why should I?</AccordionTrigger>
            <AccordionContent>
            Yes — with an account, you can update your link’s destination anytime, making it easier to fix mistakes, update content, and keep your links relevant for better branding and tracking.
            </AccordionContent>
            </AccordionItem>

        </Accordion>

    </div>
  )
}

export default Landing
