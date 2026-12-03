import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

export const getAuthRevoke = os
  .route({
    method: 'GET',
    path: '/auth.revoke',
    tags: ['auth'],
    description: 'Revokes a token.',
    successDescription: 'Typical success response',
  })
  .input(
    type({
      token: type('string'),
      'test?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type({ ok: DefsOkTrueSchema, revoked: 'boolean', '+': 'reject' }).describe(
      'Schema for successful response from auth.revoke method',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
