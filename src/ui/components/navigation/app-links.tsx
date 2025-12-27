import { AppLinks } from "@/types/app-links";
import { RiLinkedinFill, RiSlackFill, RiYoutubeFill } from "react-icons/ri";

 // lien de navigation 
 const footerApplicationLinks: AppLinks[] = [
    {
        label: "Acceuil",
        baseUrl: "/",
        type: "internal"
    },

      {
        label: "Projets",
        baseUrl: "/#",
        type: "internal"
    },

      {
        label: "Codeurs-pro",
        baseUrl: "/#",
        type: "internal"
    },

      {
        label: "Formation",
        baseUrl: "/#",
        type: "internal"
    },
];

 const footUserList: AppLinks[] = [
    {
        label: "Mon espace",
        baseUrl: "/#",
        type: "internal"
    },

     {
        label: "Connexion",
        baseUrl: "/connexion",
        type: "internal"
    },

     {
        label: "Inscription",
        baseUrl: "/connexion/inscription",
        type: "internal"
    },

     {
        label: "Mot de passe Oublier",
        baseUrl: "/connexion/mot-de-passe-perdu",
        type: "internal"
    },
]

export const footInformationList: AppLinks[] = [
    {
        label: "CGU",
        baseUrl: "/#",
        type: "internal"
    },

        {
        label: "Confidentialite",
        baseUrl: "/#",
        type: "internal"
    },

        {
        label: "A propos",
        baseUrl: "/#",
        type: "internal"
    },

        {
        label: "Contact",
        baseUrl: "/#",
        type: "internal"
    },
]

export const footSosialNertworkLink: AppLinks[] = [
    {
        label: "Youtube",
        baseUrl: "https://youtube.com/@remotmonkey",
        type: "externe",
        icon: RiYoutubeFill
    },

     {
        label: "Linkedin",
        baseUrl: "/#",
        type: "externe",
        icon: RiLinkedinFill
    },

     {
        label: "slack",
        baseUrl: "https://coders-monkeys.slack.com",
        type: "externe",
        icon: RiSlackFill
    },


];

 export const footerLinks = [
    {
        label: "App",
        links: footerApplicationLinks
    },

     {
        label: "Utilisateur",
        links: footUserList
    },


     {
        label: "Information",
        links: footInformationList
    },

     {
        label: "Reseau",
        links: footSosialNertworkLink
    },
]