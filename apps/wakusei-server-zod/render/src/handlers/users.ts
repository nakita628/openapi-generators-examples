import { os } from '@orpc/server'
import { UserSchema } from '../components'

export const getUsers = os
  .route({
    method: 'GET',
    path: '/users',
    tags: ['Users'],
    summary: 'Get the authenticated user',
    description: 'Retrieve the user associated with the provided API key.\n',
  })
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
