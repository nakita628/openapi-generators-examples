import { os } from '@orpc/server'
import { UserSchema } from '../components'

export const getMe = os
  .route({
    method: 'GET',
    path: '/me',
    tags: ['Users'],
    summary: 'Get the authorised user',
    description: 'Gets the user that corresponds to the access token used in the request.',
    successDescription: 'Success',
  })
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
