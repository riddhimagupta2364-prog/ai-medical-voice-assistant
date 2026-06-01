'use client'
import React, { useEffect } from 'react'
import axios from 'axios';
import { useUser } from '@clerk/nextjs';

function Provider({ children }: 
    Readonly<{ 
        children: React.ReactNode 

    }>) {
        // if user add any logic then it write in useEffect
        const {user}=useUser();
        useEffect(() => {
            user&&CreateNewUser();
        }, [user])

        const CreateNewUser = async () => {
            const result=await axios.post('/api/users');
            console.log(result.data);
        }

  return <>{children}</>;
}

export default Provider
