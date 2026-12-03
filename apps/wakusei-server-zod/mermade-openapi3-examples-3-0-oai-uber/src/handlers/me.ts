import { os } from '@orpc/server'
import { ProfileSchema } from '../components'

export const getMe = os
  .route({
    method: 'GET',
    path: '/me',
    tags: ['User'],
    summary: 'User Profile',
    description:
      'The User Profile endpoint returns information about the Uber user that has authorized with the application.',
    successDescription: 'Profile information for a user',
  })
  .output(ProfileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
