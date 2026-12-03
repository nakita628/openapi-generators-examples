import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, ObjsUserSchema } from '../components'

export const getUsersInfo = os
  .route({
    method: 'GET',
    path: '/users.info',
    tags: ['users'],
    description: 'Gets information about a user.',
    successDescription: 'Typical success response',
  })
  .input(
    type({
      token: type('string'),
      'include_locale?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'user?': type('string'),
    }),
  )
  .output(
    type({ ok: DefsOkTrueSchema, user: ObjsUserSchema, '+': 'delete' }).describe(
      'Schema for successful response from users.info method',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
