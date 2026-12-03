import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.pipe(
      v.strictObject({ ok: DefsOkTrueSchema }),
      v.description('Schema for successful response from users.setPresence method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
