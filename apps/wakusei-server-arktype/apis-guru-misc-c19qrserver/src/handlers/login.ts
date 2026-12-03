import { os } from '@orpc/server'
import { type } from 'arktype'
import { LoginResponseSchema } from '../components'

export const postLogin = os
  .route({
    method: 'POST',
    path: '/login',
    tags: ['Authentication'],
    summary: 'Log in to get an API token',
    description: 'Submit your email and password to get an API token',
    successDescription: 'Success',
  })
  .input(
    type({ 'email?': 'string', 'password?': 'string', 'source?': "'iOS' | 'android' | 'web'" }),
  )
  .output(LoginResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
