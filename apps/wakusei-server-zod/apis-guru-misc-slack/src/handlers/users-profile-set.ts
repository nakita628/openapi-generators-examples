import { os } from '@orpc/server'
import * as z from 'zod'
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
    z
      .strictObject({
        email_pending: z.email().exactOptional(),
        ok: DefsOkTrueSchema,
        profile: ObjsUserProfileSchema,
        username: z.string(),
      })
      .meta({ description: 'Schema for successful response from users.profile.set method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
