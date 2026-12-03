import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, ObjsUserProfileSchema } from '../components'

export const postUsersProfileSet = os
  .route({
    method: 'POST',
    path: '/users.profile.set',
    tags: ['users.profile', 'users'],
    description: 'Set the profile information for a user.',
    successDescription: 'Typical success response',
  })
  .output(
    type({
      'email_pending?': 'string.email',
      ok: DefsOkTrueSchema,
      profile: ObjsUserProfileSchema,
      username: 'string',
      '+': 'reject',
    }).describe('Schema for successful response from users.profile.set method'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
