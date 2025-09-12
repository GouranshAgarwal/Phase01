import z from "zod"

export const formSchema = z.object({
    name:z.string().max(20).min(1).regex(/^[a-zA-Z]+$/, {error:"Invalid Name"}),
    email:z.email({ pattern:z.regexes.email }),
    contact: z.string().regex(/^[0-9]{10}$/, "Invalid contact number"),
    profilePhoto: z
      .any()
      .refine((files) => files instanceof FileList && files.length > 0, "Profile photo is required")
      .transform((files) => files[0]) // take first file
      .refine((file) => file.size <= 625000, "File must be <= 625KB")
      .refine((file) => ["image/png", "image/jpeg", "image/webp"].includes(file.type), "Only PNG/JPEG/WEBP allowed"),

    uploadedFile: z
      .any()
      .refine((files) => files instanceof FileList && files.length > 0, "File is required")
      .transform((files) => files[0]) // take first file
      .refine((file) => file.size <= 2.5e6, "File must be <= 2.5MB")
      .refine((file) => file.type === "application/pdf", "Only PDF allowed"),

    // profilePhoto: z.file().max(6.25e5).mime(["image/png", "image/jpeg", "image/webp"]).transform((file)=>file[0]),
    // uploadedFile: z.file().max(2.5e6).mime(["application/pdf"]).transform((file)=>file[0]), ....This is given in the docs but is not working correctly
    dateOfBirth: z.string().transform((str)=>new Date(str)).refine((date) => !isNaN(date.getTime()), "Invalid date").refine(date=>{
        const today = new Date();
        const age = today.getFullYear() - date.getFullYear();
        return age >= 18;
    }, {error:"You must be at least 18 years old"}),
    gender: z.enum(["Male", "Female", "Other", "Prefaer not to say"]),
    password: z.string().max(20).min(6).regex(/^(?=.*?[a-z])(?=.*?[A-Z])(?=.*?[0-9])(?=.*?[!@#$%&*-]).{6,}$/, "Password must contain at least 1, lowercase 1, uppercase 1, special Character, 1 number and should be at least 6 character long "),
    confirmPassword: z.string().max(20).min(6).regex(/^(?=.*?[a-z])(?=.*?[A-Z])(?=.*?[0-9])(?=.*?[!@#$%&*-]).{6,}$/, "Please re-enter the password correctly"),
}).refine((data)=> data.password === data.confirmPassword,{
    error: "Password and Confirm Password do not match",
    path:["confirmPassword"],
});