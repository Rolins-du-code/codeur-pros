import { SubmitHandler, useForm } from "react-hook-form"
import { RegisterView } from "./register.view"
import { RegisterFormFielsType } from "@/types/form";
import { useState } from "react";


export const RegisterContainer = () =>{

  
    const [isLoading, setIsLoading ] = useState<boolean>(false);

    const {

        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        handleSubmit, formState: {errors}, register, setError, reset
    } = useForm <RegisterFormFielsType>();

    const onSubmit: SubmitHandler<RegisterFormFielsType> = async (formData) =>{
        setIsLoading(true);
        console.log('formData', formData)
    }

    return(
        <>
            <RegisterView
                form= {{
                    handleSubmit,
                    errors,
                    register,
                    onSubmit,
                    isLoading
                }}
            />
        </>
    )
} 
    
  
