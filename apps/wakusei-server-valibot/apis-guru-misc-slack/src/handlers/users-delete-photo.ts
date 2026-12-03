import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

export const postUsersDeletePhoto = os
  .route({
    method: 'POST',
    path: '/users.deletePhoto',
    tags: ['users'],
    description: 'Delete the user profile photo',
    successDescription: 'Typical success response',
  })
  .output(
    v.pipe(
      v.strictObject({ ok: DefsOkTrueSchema }),
      v.description('Schema for successful response from users.deletePhoto method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
