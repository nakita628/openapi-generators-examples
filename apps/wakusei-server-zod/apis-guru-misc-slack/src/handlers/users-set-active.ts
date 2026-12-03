import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

export const postUsersSetActive = os
  .route({
    method: 'POST',
    path: '/users.setActive',
    tags: ['users'],
    description: 'Marked a user as active. Deprecated and non-functional.',
    successDescription: 'Typical success response',
  })
  .output(
    z
      .strictObject({ ok: DefsOkTrueSchema })
      .meta({ description: 'Schema for successful response from users.setActive method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
