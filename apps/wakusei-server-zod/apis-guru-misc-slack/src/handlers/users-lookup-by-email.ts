import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema, ObjsUserSchema } from '../components'

export const getUsersLookupByEmail = os
  .route({
    method: 'GET',
    path: '/users.lookupByEmail',
    tags: ['users'],
    description: 'Find a user with an email address.',
    successDescription: 'Typical success response',
  })
  .input(z.object({ token: z.string(), email: z.string() }))
  .output(
    z
      .looseObject({ ok: DefsOkTrueSchema, user: ObjsUserSchema })
      .meta({ description: 'Schema for successful response from users.lookupByEmail method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
