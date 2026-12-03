import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      token: v.string(),
      include_labels: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      user: v.optional(v.string()),
    }),
  )
  .output(
    v.pipe(
      v.strictObject({ ok: DefsOkTrueSchema, profile: ObjsUserProfileSchema }),
      v.description('Schema for successful response from users.profile.get method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
