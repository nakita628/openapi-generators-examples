import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

export const postUsersSetPresence = os
  .route({
    method: 'POST',
    path: '/users.setPresence',
    tags: ['users'],
    description: 'Manually sets user presence.',
    successDescription: 'Typical success response',
  })
  .output(
    type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response from users.setPresence method',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
