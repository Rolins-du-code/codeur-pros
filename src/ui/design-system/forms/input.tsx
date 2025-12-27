/* eslint-disable @typescript-eslint/no-explicit-any */
import clsx from "clsx";
import { Typographie } from "../typographie/typographie";

interface Props {
    isLoading: boolean;
    placeholder: string;
    type?: "text" | "password" | "email";
    register:any;
    errors: any;
    errorsMessage?:string;
    id: string;
    required?: boolean;
    isAutocompleted?: boolean;
}

export const Input = ({
    isLoading,
    placeholder, 
    type="text", 
    register, 
    errors, 
    errorsMessage="Tu dois renseigne ce champ", 
    id, 
    required = true, 
    isAutocompleted = false,
}: Props) => {

    return (
        <div className="space-y-2">
               <input type={type} 
        placeholder={placeholder} 
        className={clsx(
            isLoading && "cursor-not-allowed",
            errors[id] ? "placeholder-red-500 text-red-500" : "placeholder-gray-400",
            "w-full p-4 font-light  border hover:border-purple-600 border-gray-300 rounded-2xl focus:outline-none focus:right-1 focus:ring-purple-500 "
        )}
        disabled={isLoading} 
        {...register(id, {required: {
                        value: required,
                        message: errorsMessage
                    },
                })} autoComplete={isAutocompleted ? "on" : "off"} />
                {errors[id] && (
                    <Typographie variante="caption4" component="div" theme="danger" className="text-red-500">
                        {errors[id]?.message}
                    </Typographie>
                )}
        </div>
     
    )
}