import { os } from '@orpc/server'
import { UserResponseSchema } from '../components'

export const getUser = os
  .route({
    method: 'GET',
    path: '/user',
    tags: ['User'],
    summary: 'User info',
    description: 'Returns authenticated user information',
    successDescription: 'The user info',
  })
  .output(UserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
