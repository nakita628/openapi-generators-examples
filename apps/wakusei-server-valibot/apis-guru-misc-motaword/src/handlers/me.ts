import { os } from '@orpc/server'
import { UserSchema, UserUpdateContentSchema } from '../components'

export const getMe = os
  .route({
    method: 'GET',
    path: '/me',
    tags: ['User'],
    summary: 'View your account info',
    description:
      'Get your user information, including client, corporate account and vendor account information.',
    successDescription: 'User summary',
  })
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMe = os
  .route({
    method: 'POST',
    path: '/me',
    tags: ['User'],
    summary: 'Update your account info',
    successDescription: 'User info',
  })
  .input(UserUpdateContentSchema)
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
