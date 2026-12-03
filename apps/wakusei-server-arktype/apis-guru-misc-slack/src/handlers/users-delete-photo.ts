import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response from users.deletePhoto method',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
