// There are basic things that RHF handles
// It manages form data, handles form submission and it handles validations
import { useForm } from "react-hook-form";
export default function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const SubmitFn = (data) => {
    console.log(data);
    reset();
  };
  return (
    <form
      onSubmit={handleSubmit(SubmitFn)}
      className='flex flex-col space-y-4 justify-center text-white items-center bg-blue-700 min-h-screen'>
      <h1 className='text-3xl mb-8'>Login page</h1>
      <div>
        <label htmlFor='' className='block text-xl my-2'>
          Username
        </label>
        <input
          type='text'
          className='md:w-[30vw] px-2 w-[70vw] bg-white text-gray-800 border-none py-2 rounded-md'
          {...register("username", {
            required: "Username is required",
          })}
        />
        {errors.username && (
          <p className='text-red-500'>{errors.username.message}</p>
        )}
      </div>

      <div>
        <label htmlFor='' className='block text-xl my-2'>
          Email
        </label>
        <input
          type='email'
          className='md:w-[30vw] w-[70vw] bg-white text-gray-800 border-none py-2 rounded-md px-2'
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
              message: "Invalid email address",
            },
          })}
        />
        {errors.email && <p className='text-red-500'>{errors.email.message}</p>}
      </div>
      <div>
        <label htmlFor='' className='block text-xl my-2'>
          Password
        </label>
        <input
          type='password'
          className='md:w-[30vw] w-[70vw] bg-white text-gray-800 border-none py-2 rounded-md px-2'
          {...register("password", {
            required: "Password is required",
            minLength: {
              value: 6,
              message: "Password must be at least 6 characters long",
            },
          })}
        />
        {errors.password && (
          <p className='text-red-500'>{errors.password.message}</p>
        )}
      </div>
      <div>
        <button
          type='submit'
          className='bg-blue-800 text-xl w-[30vw] px-3 py-2 rounded-md border-none'>
          Log in
        </button>
      </div>
    </form>
  );
}
