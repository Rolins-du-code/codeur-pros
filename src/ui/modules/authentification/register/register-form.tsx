import { FormsType } from "@/types/form"
import { Button } from "@/ui/design-system/button/button";
import { Input } from "@/ui/design-system/forms/input";

interface Props {
    form: FormsType
}

export const RegisterForm = ({form}:Props) => {

    const { onSubmit,register,handleSubmit,isLoading,errors} = form;
    return(
        <form onSubmit={handleSubmit(onSubmit)} className="pt-8 pb-5 space-y-4">
        
        <Input
            isLoading={isLoading}
            placeholder="Entrez une address email valide"
            type="email"
            register={register}
            errors={errors}
            errorsMessage="Tu doit remplire ce champ"
            id="email"
        />  
        
        <Input
            isLoading={isLoading}
            placeholder="Mot de passe"
            type="password"
            register={register}
            errors={errors}
            errorsMessage="Tu doit remplire ce champ"
            id="password"
        />

        <Input
            isLoading={isLoading}
            placeholder="Comment nous as tu connus ?"
            register={register}
            errors={errors}
            errorsMessage="Tu doit remplire ce champ"
            id="how_did_hear"
        />

            <Button islodding={isLoading} type="submit" fullwith>S&apos;inscrire</Button>
        </form>
    )
}