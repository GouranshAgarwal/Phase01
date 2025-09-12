import './App.css'
import {useForm} from "react-hook-form"
import { formSchema } from './zodSchema/formSchema';
import { zodResolver } from "@hookform/resolvers/zod"


function App() {
  const {register, handleSubmit, formState:{errors, isDirty, isValid}} = useForm({resolver:zodResolver(formSchema), mode:"onChange"});

  const onSubmit = (data)=>{
    console.log(data);
  }
  

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>

        <label className="block text-gray-700 mb-1">
          Name <span className="text-red-500">*</span>
        </label>
        <input {...register("name")} 
          className="w-full px-4 py-2 mb-2 rounded-lg border border-gray-300 
          focus:outline-none focus:ring-2 focus:ring-blue-500 
          focus:border-transparent transition duration-200 placeholder-gray-400" 
          placeholder="Enter your name" />
        {errors.name && <p className="text-red-500">{errors.name.message}</p>}

       
        <label className="block text-gray-700 mb-1">
          Email <span className="text-red-500">*</span>
        </label>
        <input {...register("email")} 
          className="w-full px-4 py-2 mb-2 rounded-lg border border-gray-300 
          focus:outline-none focus:ring-2 focus:ring-blue-500 
          focus:border-transparent transition duration-200 placeholder-gray-400" 
          placeholder="your_mail@xyz.com" />
        {errors.email && <p className="text-red-500">{errors.email.message}</p>}

      
        <label className="block text-gray-700 mb-1">
          Password <span className="text-red-500">*</span>
        </label>
        <input {...register("password")} type="password"
          className="w-full px-4 py-2 mb-2 rounded-lg border border-gray-300 
          focus:outline-none focus:ring-2 focus:ring-blue-500 
          focus:border-transparent transition duration-200 placeholder-gray-400" 
          placeholder="Password" />
        {errors.password && <p className="text-red-500">{errors.password.message}</p>}


        <label className="block text-gray-700 mb-1">
          Confirm Password <span className="text-red-500">*</span>
        </label>
        <input {...register("confirmPassword")} type="password"
          className="w-full px-4 py-2 mb-2 rounded-lg border border-gray-300 
          focus:outline-none focus:ring-2 focus:ring-blue-500 
          focus:border-transparent transition duration-200 placeholder-gray-400" 
          placeholder="Confirm Password" />
        {errors.confirmPassword && <p className="text-red-500">{errors.confirmPassword.message}</p>}

  
        <label className="block text-gray-700 mb-1">
          Contact <span className="text-red-500">*</span>
        </label>
        <input {...register("contact")} 
          className="w-full px-4 py-2 mb-2 rounded-lg border border-gray-300 
          focus:outline-none focus:ring-2 focus:ring-blue-500 
          focus:border-transparent transition duration-200 placeholder-gray-400" 
          placeholder="10-digit number" />
        {errors.contact && <p className="text-red-500">{errors.contact.message}</p>}

       
        <label className="block text-gray-700 mb-1">
          Date of Birth <span className="text-red-500">*</span>
        </label>
        <input {...register("dateOfBirth")} type="date"
          className="w-full px-4 py-2 mb-2 rounded-lg border border-gray-300 
          focus:outline-none focus:ring-2 focus:ring-blue-500 
          focus:border-transparent transition duration-200" />
        {errors.dateOfBirth && <p className="text-red-500">{errors.dateOfBirth.message}</p>}

        
        <label className="block text-gray-700 mb-1">
          Gender <span className="text-red-500">*</span>
        </label>
        <input {...register("gender")} 
          className="w-full px-4 py-2 mb-2 rounded-lg border border-gray-300 
          focus:outline-none focus:ring-2 focus:ring-blue-500 
          focus:border-transparent transition duration-200 placeholder-gray-400" 
          placeholder="Male / Female / Other" />
        {errors.gender && <p className="text-red-500">{errors.gender.message}</p>}

       
        <label className="block text-gray-700 mb-1">
          Profile Photo <span className="text-red-500">*</span>
        </label>
        <input {...register("profilePhoto")} type="file"
          className="w-full px-4 py-2 mb-2 rounded-lg border border-gray-300 
          focus:outline-none focus:ring-2 focus:ring-blue-500 
          focus:border-transparent transition duration-200" />
        {errors.profilePhoto && <p className="text-red-500">{errors.profilePhoto.message}</p>}

        
        <label className="block text-gray-700 mb-1">
          Upload File <span className="text-red-500">*</span>
        </label>
        <input {...register("uploadedFile")} type="file"
          className="w-full px-4 py-2 mb-2 rounded-lg border border-gray-300 
          focus:outline-none focus:ring-2 focus:ring-blue-500 
          focus:border-transparent transition duration-200" />
        {errors.uploadedFile && <p className="text-red-500">{errors.uploadedFile.message}</p>}

       
        <button type="submit" disabled={!isDirty || !isValid} 
          className="bg-blue-500 text-white rounded-2xl px-4 py-2 mt-4 disabled:bg-gray-500 hover:bg-blue-600 transition duration-200">
          Submit
        </button>

      </form>

    </>
  )
}

export default App
