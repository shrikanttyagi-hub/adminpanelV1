"use client";

import toast from "react-hot-toast";
import { apiConnector } from "../apiConnector";
import { authEndpoints } from "../apis";

export function login(formData,router) {

    return async(dispatch) => {
        const toastId = toast.loading("Loading...");
        // dispatch(setLoading(true));
        try{
            const response = await apiConnector("POST" , authEndpoints.LOGIN_API , formData);
            console.log(response);

            if(response.data.success === true){
                // dispatch(setToken(response.data.token));
                // dispatch(setUser(response.data.user));
                console.log("Token : ", response.data.token);
                console.log("User : ", response.data.user);
                localStorage.setItem('token' , JSON.stringify(response.data.token));
                localStorage.setItem('user',JSON.stringify(response.data.user));
                console.log(JSON.parse(localStorage.getItem('token')));
                router.push('/dashboard');
                toast.success(response.data.message);
            }
            
            else if(response.data.message === "not"){
                router.push('/login')
                toast.error("User does not exist!");
            }

            else{
                toast.error(response.data.message);
            }

        } catch(error) {
            toast.error("Unable to Login");
        }
        // dispatch(setLoading(false));
        toast.dismiss(toastId);
    }
}