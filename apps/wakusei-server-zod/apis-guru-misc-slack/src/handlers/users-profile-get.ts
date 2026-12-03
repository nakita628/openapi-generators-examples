import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema, ObjsUserProfileSchema } from '../components'

export const getUsersProfileGet = os
  .route({
    method: 'GET',
    path: '/users.profile.get',
    tags: ['users.profile', 'users'],
    description: "Retrieves a user's profile information.",
    successDescription: 'Typical success response',
  })
  .input(
    z.object({
      token: z.string(),
      include_labels: z.stringbool().exactOptional(),
      user: z.string().exactOptional(),
    }),
  )
  .output(
    z
      .strictObject({ ok: DefsOkTrueSchema, profile: ObjsUserProfileSchema })
      .meta({ description: 'Schema for successful response from users.profile.get method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
