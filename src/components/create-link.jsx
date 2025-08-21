import React, { useEffect, useRef, useState } from 'react';
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { UrlState } from '@/context';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Error from './error';
import { Card } from './ui/card';
import * as yup from 'yup';
import { QRCode } from 'react-qrcode-logo';
import useFetch from '@/hooks/use-fetch';
import { createUrl } from '@/db/apiUrls';
import { PulseLoader } from 'react-spinners';

const CreateLink = () => {

    const { user } = UrlState();
    const ref = useRef();
    const navigate = useNavigate();
    let [searchParams, setSearchParams] = useSearchParams();
    const longLink = searchParams.get("createNew");

    const [errors , setErrors] = useState({});
    const [formValues , setFormValues] = useState({
        title: "",
        longUrl: longLink ? longLink : "",
        customUrl: "",
    });

    const schema = yup.object().shape({
        title: yup.string().required("Title is required"),
        longUrl: yup
        .string()
        .url("Must be a valid URL")
        .required("Long URL is required"),
        customUrl: yup.string(),
    });

    const handleChange = (e) => {
        setFormValues({
            ...formValues,
            [e.target.id]: e.target.value,
        });
    };

     const { loading, error, data, fn:fnCreateUrl,} 
     = useFetch( createUrl);
    //const { loading, error, data, fn: fnCreateUrl } = useFetch(createUrl);


    useEffect(() => {
    if (error === null && data) {
      navigate(`/link/${data[0].id}`);
    }
  }, [error, data]);


  const createNewLink = async () => {
    setErrors([]);
    try {
      await schema.validate(formValues, {abortEarly: false});

      const canvas = ref.current.canvasRef.current;
      const blob = await new Promise((resolve) => canvas.toBlob(resolve));

      await fnCreateUrl( {...formValues, user_id: user.id}, blob);
    } catch (e) {
      const newErrors = {};

      e?.inner?.forEach((err) => {
        newErrors[err.path] = err.message;
      });

      setErrors(newErrors);
    }
  };



   return (
    
    <Dialog defaultOpen={longLink}
    onOpenChange={(res) => {if(!res) setSearchParams({});
    }}
    >
      <form>

        <DialogTrigger asChild>
          <Button  className="w-32 bg-[#D4AF37]  hover:bg-[#ecc440] ">Create Link</Button>
        </DialogTrigger>

        <DialogContent className="sm:max-w-[425px]">

          <DialogHeader>
            <DialogTitle className=" font-bold text-2xl">Create your link</DialogTitle>
            <DialogDescription className=" italic text-[13px] pb-1">
              Turn long, messy URLs into short and shareable links instantly!
            </DialogDescription>
          </DialogHeader>

          {formValues?.longUrl && <QRCode value={formValues?.longUrl} size={100} ref={ref}/>}

          <div className="grid gap-4">

            <div className="grid gap-2">
              <Label >Title</Label>
              <Input 
                id="title" 
                value={formValues.title} 
                placeholder="Title for your link..." 
                onChange={handleChange}
              />
              {errors.title && <Error message={errors.title} />}
            </div>

            {/* <div className="grid gap-2">
              <Label >Short URL</Label>
              <Input id="shortUrl" placeholder="Create Your Short URL " />
              <Error message={"Some error has occurred"}/>
            </div> */}

            <div className="grid gap-2">
              <Label >Long URL</Label>
              <Input 
                id="longUrl" 
                value={formValues.longUrl}
                placeholder="Enter the Original URL " 
                onChange={handleChange}
                />
              {errors.longUrl && <Error message={errors.longUrl} />}
            </div>
            
            <div className="grid gap-2">
              <Label>Custom Link</Label>
              <div className=' flex items-center gap-2'>
                <Card className="p-2">brevIt.in</Card>/
                <Input 
                  id="customUrl" 
                  placeholder="Custom link (optional) " 
                  value={formValues.customUrl}
                  onChange={handleChange}
                  />
              </div>
              {error &&<Error message={errors.message} />}
            </div>

          </div>

          <DialogFooter className=" justify-center sm:justify-end">

            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>

            <Button disabled={loading} className="bg-[#D4AF37]" onClick={createNewLink}> {loading ? <PulseLoader size={10} color='#D4AF37'/> : "Shorten Link"} </Button>

          </DialogFooter>

        </DialogContent>

      </form>
    </Dialog>
  )
}

export default CreateLink;
