import { os } from '@orpc/server'
import { PasswordResetBodySchema, UserResponseSchema } from '../components'

export const getMe = os
  .route({
    method: 'GET',
    path: '/me',
    tags: ['Users'],
    summary: 'Retrieve the currently authenticated user',
    successDescription: 'The currently authenticated user.',
  })
  .output(UserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMePassword = os
  .route({
    method: 'PUT',
    path: '/me/password',
    tags: ['Users'],
    summary: 'Update a password',
    successStatus: 204,
    successDescription: 'Password successfully updated',
  })
  .input(PasswordResetBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
