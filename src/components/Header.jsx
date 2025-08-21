import React from 'react'
import { MdLogout } from "react-icons/md";
import { Link, useNavigate } from 'react-router-dom'
import { Button } from './ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { LinkIcon } from 'lucide-react';
import { UrlState } from '@/context';
import useFetch from '@/hooks/use-fetch';
import { logout } from '@/db/apiAuth';
import { CircleLoader } from 'react-spinners';



const Header = () => {

    const navigate = useNavigate();
    
    const {user, fetchUser} = UrlState();

    const{ loading ,fn:fnLogout} = useFetch(logout);

  return (

    <>
    <nav className=' py-4 flex justify-between items-center'>

        <Link to="/">
            <img src="/logo-remove-bg.png" className=' h-16 ' alt="logo" />
        </Link>

        <div>{!user ?
        <Button onClick={ ()=> navigate("/auth")}>Login</Button>
        :(
            <DropdownMenu>
                <DropdownMenuTrigger className=" rounded-full overflow-hidden ">
                    <Avatar>
                      <AvatarImage src={user.user_metadata?.profile_pic} className=" object-cover" />
                      <AvatarFallback>K</AvatarFallback>
                    </Avatar>
                </DropdownMenuTrigger>
             <DropdownMenuContent>
                <DropdownMenuLabel>{user.user_metadata?.name}</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                <Link to="/dashboard" className='flex'><LinkIcon className=' mr-2'/>
                My Links</Link>
                </DropdownMenuItem>
                <DropdownMenuItem className=" text-red-500">
                    <MdLogout className=' text-red-500  mr-2' /><span onClick={() => {
                      fnLogout().then(()=>
                        fetchUser(),
                         navigate("/")
                      ).catch(err => console.error("Logout failed:", err));
                    }}>Logout</span>

                    </DropdownMenuItem>
             </DropdownMenuContent>
            </DropdownMenu>
        )}
        </div>

        
    </nav>
    { loading && <CircleLoader className='mb-4' width={'100%'} color='#D4AF37'/>}

    </>
  )  
}

export default Header
