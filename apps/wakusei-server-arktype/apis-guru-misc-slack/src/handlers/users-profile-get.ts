import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      token: type('string'),
      'include_labels?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'user?': type('string'),
    }),
  )
  .output(
    type({ ok: DefsOkTrueSchema, profile: ObjsUserProfileSchema, '+': 'reject' }).describe(
      'Schema for successful response from users.profile.get method',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
