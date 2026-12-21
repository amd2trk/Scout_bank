import z from "zod"

export const registerschema = z.object({
    name:z.string().nonempty("This field can't be empty").min(3,"Minimum length is 2 character").max(30,"Maximum length is 30 characters").regex(/^[a-z0-9_-]{3,15}$/,"Must be alphabeticl letters"),
    email:z.email().nonempty("This field can't be empty").regex(/[^@ \t\r\n]+@[^@ \t\r\n]+/),
    scoutOrg: z.string().nonempty("This field can't be empty").min(2,"Minimum length is 2 character").max(30,"Maximum length is 50 characters"),
    password: z.string().nonempty("This field can't be empty").min(2,"Minimum length is 2 character").max(30,"Maximum length is 30 characters"),
    confirmPassword: z.string().nonempty("This field can't be empty").min(2,"Minimum length is 2 character").max(30,"Maximum length is 30 characters"),
    telNumber: z.string().nonempty("This field can't be empty").regex(/^01[0125][0-9]{8}$/,"Must be egyptian number")
}).refine((obj)=>{
return obj.password == obj.confirmPassword
},{
    error:"Password & Confirm Password don't match" , 
    path: ["confirmPassword"]
})