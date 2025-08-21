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
import {login} from '@/db/apiAuth';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { UrlState } from '@/context';

const Login = () => {

   const [error, setError] = useState([]);
    const [formData, setFormData]= useState({
        email:"",
        password:""
    });
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const longLink= searchParams.get("createNew");

    const handleInputChange = (e) =>{
        const {name,value} = e.target;
        setFormData((prev) =>({
            ...prev, [name]:value,
        }));
    };

    const {data, errors, loading, fn:fnLogin }= useFetch(login, formData);
    const { fetchUser}=UrlState();
    
    useEffect(() => {
        console.log(data);
    if(!errors  && data){
        console.log("navigated")
        navigate(`/dashboard?${longLink ? `?createNew=${longLink}` : ""}`);
        fetchUser();
    }
      
      
      // eslint-disable-next-line react-hooks/exhaustive-deps
      }, [data, errors]);
    
     
    const handleLogin = async () => {
        setError([]);
        try{
            const schema =Yup.object().shape({
                email:Yup.string()
                .email("Invalid Email")
                .required("Email is Required"),
                password:Yup.string()
                .min(6, "Password must be at least 6 characters")
                .required("Password is required ")
            });

            await schema.validate(formData,{abortEarly:false});
            //api call
            await fnLogin();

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
                <CardTitle>Login to your account</CardTitle>
                <CardDescription>
                Enter your email & password below to login to your account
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
                    <div className="flex items-center">
                        <Label htmlFor="password">Password</Label>
                        <a
                        href="#"
                        className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                        >
                        Forgot your password?
                        </a>
                    </div>
                    <Input name="password" 
                    placeholder="Your password must be at least 6+ characters.. " 
                    type="password" 
                    onChange={handleInputChange}
                    required />
                    {error.password && <Error message={error.password} />}
                    </div>
                </div>
                </form>
            </CardContent>
            
            <CardFooter className="flex-col gap-2">
                <Button onClick={handleLogin} type="submit" className="w-full bg-[#f2ce4c]">
                { loading ? <RiseLoader size={10} color='#fff'/>:"Login"}
                </Button>
                <Button variant="outline" className="w-full">
                Login with Google
                </Button>
            </CardFooter>
            </Card>
    </div>
  )
}

export default Login;
