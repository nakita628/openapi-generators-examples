import { os } from '@orpc/server'
import * as z from 'zod'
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
    z
      .strictObject({ ok: DefsOkTrueSchema })
      .meta({ description: 'Schema for successful response from users.deletePhoto method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
