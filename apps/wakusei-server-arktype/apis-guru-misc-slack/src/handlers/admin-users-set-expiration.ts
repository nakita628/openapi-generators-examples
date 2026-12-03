import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

export const postAdminUsersSetExpiration = os
  .route({
    method: 'POST',
    path: '/admin.users.setExpiration',
    tags: ['admin.users', 'admin'],
    description: 'Set an expiration for a guest user',
    successDescription: 'Typical success response',
  })
  .output(
    type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
