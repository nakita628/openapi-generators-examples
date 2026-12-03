import { os } from '@orpc/server'
import { UserSchema } from '../components'

export const getMe = os
  .route({
    method: 'GET',
    path: '/me',
    description: 'Provides information about the signed in user.\n',
    successDescription: 'signed in user',
  })
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
