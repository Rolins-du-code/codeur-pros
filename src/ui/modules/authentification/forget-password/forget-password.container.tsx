import { useState } from "react";
import { ForgetPasswordView } from "./forget-password.view"
import { SubmitHandler, useForm } from "react-hook-form";
import { ForgetPsswordFormFielsType } from "@/types/form";

export const ForgetPasswordContainer = () =>{

      const [isLoading, setIsLoading ] = useState<boolean>(false);
        
            const {
        
                // eslint-disable-next-line @typescript-eslint/no-unused-vars
                handleSubmit, formState: {errors}, register, setError, reset
            } = useForm <ForgetPsswordFormFielsType>();
        
            const onSubmit: SubmitHandler<ForgetPsswordFormFielsType> = async (formData) =>{
                setIsLoading(true);
                console.log('formData', formData)
            }
    return(
        <ForgetPasswordView
              form={{
                errors,
                register,
                handleSubmit,
                onSubmit,
                isLoading
             }} 
        />
    )
}