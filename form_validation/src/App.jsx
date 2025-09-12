import './App.css'
import {useForm} from "react-hook-form"
import { formSchema } from './zodSchema/formSchema';
import { zodResolver } from "@hookform/resolvers/zod"


function App() {
  const {register, handleSubmit, formState:{errors, isValid, isDirty}} = useForm({resolver:zodResolver(formSchema), mode: "onChange"});

  const onSubmit = (data)=>{
    console.log(data);
  }
  

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        
        <input {...register("name")} className="w-full px-4 py-2 mb-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 placeholder-gray-400" placeholder='Name'/>
        {errors.name && <p>{errors.name.message}</p>}

        <input {...register("email")} className="w-full px-4 py-2 mb-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 placeholder-gray-400" placeholder='your_mail@xyz.com'/>
        {errors.email && <p>{errors.email.message}</p>}

        <input {...register("password")} className="w-full px-4 py-2 mb-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 placeholder-gray-400" placeholder='password'/>
        {errors.password && <p>{errors.password.message}</p>}

        <input {...register("confirmPassword")} className="w-full px-4 py-2 mb-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 placeholder-gray-400" placeholder='confirm password'/>
        {errors.confirmPassword && <p>{errors.confirmPassword.message}</p>}

        <input {...register("contact")} className="w-full px-4 py-2 mb-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 placeholder-gray-400" placeholder='contact'/>
        {errors.contact && <p>{errors.contact.message}</p>}

        <input {...register("dateOfBirth")} type='date' className="w-full px-4 py-2 mb-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 placeholder-gray-400" placeholder='date of birth'/>
        {errors.dateOfBirth && <p>{errors.dateOfBirth.message}</p>}

        <input {...register("gender")} className="w-full px-4 py-2 mb-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 placeholder-gray-400" placeholder='gender'/>
        {errors.gender && <p>{errors.gender.message}</p>}

        <input {...register("profilePhoto")} type='file' className="w-full px-4 py-2 mb-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 placeholder-gray-400" placeholder='profile photo'/>
        {errors.profilePhoto && <p>{errors.profilePhoto.message}</p>}

        <input {...register("uploadedFile")} type='file' className="w-full px-4 py-2 mb-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 placeholder-gray-400" placeholder='upload file'/>
        {errors.uploadedFile && <p>{errors.uploadedFile.message}</p>}

        <button type='submit' disabled={!isDirty || !isValid} className='bg-blue-400 rounded-2xl px-2 py-2'>Submit</button>

      </form>
    </>
  )
}

export default App
