import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.pipe(
      v.strictObject({
        email_pending: v.optional(v.pipe(v.string(), v.email())),
        ok: DefsOkTrueSchema,
        profile: ObjsUserProfileSchema,
        username: v.string(),
      }),
      v.description('Schema for successful response from users.profile.set method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
