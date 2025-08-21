import React, { useEffect, useState } from 'react'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from './ui/button';
import { Label } from '@radix-ui/react-dropdown-menu';
import { Input } from './ui/input';
import {  RiseLoader } from 'react-spinners';
import Error from './error';
import * as Yup from 'yup'
import useFetch from '@/hooks/use-fetch';
import {signUp} from '@/db/apiAuth';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { UrlState } from '@/context';

const Signup = () => {

   const [error, setError] = useState([]);
    const [formData, setFormData]= useState({
        name:"",
        email:"",
        password:"",
        profile_pic:null,
    });
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const longLink= searchParams.get("createNew");

    const handleInputChange = (e) =>{
        const {name,value,files} = e.target;
        setFormData((prev) =>({
            ...prev, [name] : files ? files[0] : value,
        }));
    };

    const {data, errors, loading, fn:fnSignup }= useFetch(signUp, formData);
    const { fetchUser}=UrlState();
    
    useEffect(() => {
        console.log(data);
    if(!errors  && data){
         navigate(`/dashboard?${longLink ? `?createNew=${longLink}` : ""}`);
        fetchUser();
    }
      
      
      // eslint-disable-next-line react-hooks/exhaustive-deps
      }, [ errors, loading]);
    
     
    const handleSignup = async () => {
        setError([]);
        try{
            const schema =Yup.object().shape({
                name:Yup.string().required("Name is required"),
                email:Yup.string()
                .email("Invalid Email")
                .required("Email is Required"),
                password:Yup.string()
                .min(6, "Password must be at least 6 characters")
                .required("Password is required "),
                profile_pic:Yup.mixed().required("Please select your profile pic"),
            });

            await schema.validate(formData,{abortEarly:false});
            //api call
            await fnSignup();

        }catch(e){
            const newErrors ={};

            e?.inner?.forEach((err) => {
                newErrors[err.path] = err.message;
            });

            setError(newErrors);
        }
    };

  return (
    <div>
     
            <Card className="w-full max-w-sm">
            <CardHeader>
                <CardTitle>Create your account</CardTitle>
                <CardDescription>
                Don&rsquo;t have an account? Enter your details and sign up now!
                </CardDescription>
                {errors &&<Error message={errors.message}/>}
                {/* <CardAction>
                <Button variant="link">Sign Up</Button>
                </CardAction> */}
            </CardHeader>

            <CardContent>
                <form>
                <div className="flex flex-col gap-6">
                    <div className="grid gap-2">
                    <Label htmlFor="name">Username</Label>
                    <Input
                        name="name"
                        type="text"
                        placeholder="Enter your name"
                        onChange={handleInputChange}
                        required
                    />
                    {error.name && <Error message={error.name} />}
                    </div>
                    <div className="grid gap-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                        name="email"
                        type="email"
                        placeholder="m@example.com"
                        onChange={handleInputChange}
                        required
                    />
                    {error.email && <Error message={error.email} />}
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="password">Password</Label>                    
                    <Input name="password" 
                    placeholder="Your password must be at least 6+ characters.. " 
                    type="password" 
                    onChange={handleInputChange}
                    required />
                    {error.password && <Error message={error.password} />}
                    </div>

                    <div className="grid gap-2">
                      <Label htmlFor="profile_pic">Password</Label>                    
                    <Input name="profile_pic" 
                    accept="image/*"
                    type="file" 
                    onChange={handleInputChange}
                    required />
                    {error.profile_pic && <Error message={error.profile_pic} />}
                    </div>
                </div>
                </form>
            </CardContent>
            
            <CardFooter className="flex-col gap-2">
                <Button onClick={handleSignup} type="submit" className="w-full bg-[#f2ce4c]">
                { loading ? <RiseLoader size={10} color='#fff'/>:"Create Account"}
                </Button>
                <Button variant="outline" className="w-full">
                Login with Google
                </Button>
            </CardFooter>
            </Card>
    </div>
  )
}

export default Signup;
