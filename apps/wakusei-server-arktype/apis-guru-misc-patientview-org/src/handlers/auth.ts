import { os } from '@orpc/server'
import { type } from 'arktype'
import { CredentialsSchema } from '../components'

export const postAuthLogin = os
  .route({
    method: 'POST',
    path: '/auth/login',
    tags: ['auth-controller'],
    summary: 'Log In',
    description:
      'Authenticate using username and password, returns token, which must be added to X-Auth-Token in header of all future requests',
    successDescription: 'Description was not specified',
  })
  .input(CredentialsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAuthLogoutToken = os
  .route({
    method: 'DELETE',
    path: '/auth/logout/{token}',
    tags: ['auth-controller'],
    summary: 'Log Out',
    description: 'Log Out',
    successDescription: 'Description was not specified',
  })
  .input(type({ token: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthTokenBasicuserinformation = os
  .route({
    method: 'GET',
    path: '/auth/{token}/basicuserinformation',
    tags: ['auth-controller'],
    summary: 'Get Basic User Information',
    description:
      'Once logged in and have a token, get basic user information including group role membership',
  })
  .input(type({ token: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
