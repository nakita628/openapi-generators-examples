import { os } from '@orpc/server'
import { type } from 'arktype'
import { UserSchema } from '../components'

export const getAuthMe = os
  .route({
    method: 'GET',
    path: '/auth/me',
    tags: ['auth', 'users'],
    summary: 'Get logged-in user',
    description: 'Returns the currently logged-in user.',
    successDescription: 'Object containing the logged-in user in JSON',
  })
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthPlex = os
  .route({
    method: 'POST',
    path: '/auth/plex',
    tags: ['auth'],
    summary: 'Sign in using a Plex token',
    description:
      'Takes an `authToken` (Plex token) to log the user in. Generates a session cookie for use in further requests. If the user does not exist, and there are no other users, then a user will be created with full admin privileges. If a user logs in with access to the main Plex server, they will also have an account created, but without any permissions.',
  })
  .input(type({ authToken: 'string' }))
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthLocal = os
  .route({
    method: 'POST',
    path: '/auth/local',
    tags: ['auth'],
    summary: 'Sign in using a local account',
    description:
      'Takes an `email` and a `password` to log the user in. Generates a session cookie for use in further requests.',
  })
  .input(type({ email: 'string', password: 'string' }))
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthLogout = os
  .route({
    method: 'POST',
    path: '/auth/logout',
    tags: ['auth'],
    summary: 'Sign out and clear session cookie',
    description:
      'Completely clear the session cookie and associated values, effectively signing the user out.',
  })
  .output(type({ 'status?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthResetPassword = os
  .route({
    method: 'POST',
    path: '/auth/reset-password',
    tags: ['users'],
    summary: 'Send a reset password email',
    description: 'Sends a reset password email to the email if the user exists',
  })
  .input(type({ email: 'string' }))
  .output(type({ 'status?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthResetPasswordGuid = os
  .route({
    method: 'POST',
    path: '/auth/reset-password/{guid}',
    tags: ['users'],
    summary: 'Reset the password for a user',
    description: 'Resets the password for a user if the given guid is connected to a user',
  })
  .input(type({ guid: type('string'), password: type('string') }))
  .output(type({ 'status?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
