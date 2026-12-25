'use client'

//COMMENTED OUT TILOL ITS BROUGHT TO WORKING CONDITIONS


/* import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Controller, useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { zodResolver } from '@hookform/resolvers/zod';
import { registerschema } from '@/schema/register.schema';
import { toast } from 'sonner'; */

export default function Register() {
 /* let form = useForm({
    defaultValues: {
      name: '',
      email: '',
      telNumber: '',
      scoutOrg: '',
      password: '',
      confirmPassword: ''
    },
    resolver: zodResolver(registerschema)
  })

  let {handleSubmit} = form

  async function handleRegister( values ){
    console.log( values );
    let response = await fetch("",{
      method:'POST',
      headers:{'Content-Type':'application/json'},
       body:JSON.stringify(values) 
    })
    let result = await response.json()     
    console.log(result);
    /*if (result == success) {
    
    toast.success("registration successful".{
      duration : 3000,
      position: "top-center"})
    } else if(result == failure){
     toast.error(result.error.message,
     duration : 3000,
      position: "top-center")}
     
  }*/

  //call register api
  

  return (
    <>
      <div className='container mx-auto my-6 flex w-full flex-1 flex-col px-4 sm:my-12 sm:w-[80%] sm:p-2'>
      <h1 className='m-3 text-center text-3xl font-bold   sm:m-4 sm:text-4xl'>Register</h1>
        {/*<form onSubmit={handleSubmit(handleRegister)}>
          <div className='mx-auto grid w-full max-w-4xl grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-2'>
            <FieldGroup>
            <Controller
              name="name"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-rhf-demo-title">
                    Name:
                  </FieldLabel>
                  <Input
                    {...field}
                    aria-invalid={fieldState.invalid}
                    placeholder="Login button not working on mobile"
                    type='text'
                    autoComplete="off"
                  />
                  {fieldState.invalid && fieldState.isTouched && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>
          <FieldGroup>
            <Controller
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-rhf-demo-title">
                    Email:
                  </FieldLabel>
                  <Input
                    {...field}
                    aria-invalid={fieldState.invalid}
                    placeholder="Login button not working on mobile"
                    type='email'
                    autoComplete="off"
                  />
                  {fieldState.invalid && fieldState.isTouched && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>
          <FieldGroup>
            <Controller
              name="telNumber"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-rhf-demo-title">
                    Telephone Number:
                  </FieldLabel>
                  <Input
                    {...field}
                    aria-invalid={fieldState.invalid}
                    placeholder="Login button not working on mobile"
                    type='tel'
                    autoComplete="off"
                  />
                  {fieldState.invalid && fieldState.isTouched && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>
          <FieldGroup>
            <Controller
              name="scoutOrg"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-rhf-demo-title">
                    Scouting Organisation:
                  </FieldLabel>
                  <Input
                    {...field}
                    aria-invalid={fieldState.invalid}
                    placeholder="Login button not working on mobile"
                    type='text'
                    autoComplete="off"
                  />
                  {fieldState.invalid && fieldState.isTouched && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>
          <FieldGroup>
            <Controller
              name="password"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-rhf-demo-title">
                    Password:
                  </FieldLabel>
                  <Input
                    {...field}
                    aria-invalid={fieldState.invalid}
                    placeholder="Login button not working on mobile"
                    type='password'
                    autoComplete="off"
                  />
                  {fieldState.invalid && fieldState.isTouched && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>
          <FieldGroup>
            <Controller
              name="confirmPassword"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-rhf-demo-title">
                    Confirm Password:
                  </FieldLabel>
                  <Input
                    {...field}
                    aria-invalid={fieldState.invalid}
                    placeholder="Login button not working on mobile"
                    type='password'
                    autoComplete="off"
                  />
                  {fieldState.invalid && fieldState.isTouched && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>
          </div>
        <div className="mx-auto flex w-full max-w-4xl justify-center sm:justify-end">
          <Button className ="m-3 min-h-11 w-full rounded-full bg-navy px-6 py-4 text-lg text-white dark:bg-blue-950 dark:text-blue-300 sm:m-4 sm:w-auto" type='submit'>Register</Button>
        </div>
        </form>*/}
      </div>

      {/* <div className='container w-[80%] mx-auto mt-12 p-2 m-5 flex-1 flex flex-col'>
        <h1 className='text-4xl   font-bold text-center'>Register</h1>
        <form onSubmit={handleSubmit} className='text-center p-5 justify-evenly flex flex-col items-center  h-full'>
          <div className='grid gap-3 md:grid-cols-2'>
            <div>
            <div className='p-2'>
              <label htmlFor="name" className='text-lg '>Enter your name:</label>
              <input type="text" name='name' id='name' required className='border-2 rounded-2xl ps-1 pe-1 m-2 border-gray-400' />
            </div>
            <div className='p-2'>
              <label htmlFor="email" className='text-lg '>Enter your email:</label>
              <input type="email" name='email' id='email' required className='border-2 rounded-2xl ps-1 pe-1 m-2 border-gray-400' />
            </div>
            <div className='p-2'>
              <label htmlFor="password" className='text-lg '>Enter your password:</label>
              <input type="password" name='password' id='password' required className='border-2 rounded-2xl ps-1 pe-1 m-2 border-gray-400' />
            </div>
          </div>
          <div>
            <div className='p-2'>
              <label htmlFor="telephone" className='text-lg '>Enter your telephone number:</label>
              <input type="tel" name='telephone' id='telephone' required className='border-2 rounded-2xl ps-1 pe-1 m-2 border-gray-400' />
            </div>
            <div className='p-2'>
              <label htmlFor="scoutingOrg" className='text-lg '>Enter your Scouting Organisation:</label>
              <input type="text" name='scoutingOrg' id='scoutingOrg' required className='border-2 rounded-2xl ps-1 pe-1 m-2 border-gray-400' />
            </div>
            <div className='p-2'>
              <label htmlFor="confirmPassword" className='text-lg '>Re-enter your password:</label>
              <input type="password" name='confirmPassword' id='confirmPassword' required className='border-2 rounded-2xl ps-1 pe-1 m-2 border-gray-400' />
            </div>
          </div>
          </div>
          <button type="submit" className='text-lg rounded-full bg-navy ps-4 pe-4 pt-2 pb-2 text-white dark:bg-blue-950 dark:text-blue-300 m-2'>Register</button>
        </form>
      </div> */}
    </>
  )
}
