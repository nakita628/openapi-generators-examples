import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema, ObjsUserSchema } from '../components'

export const getUsersLookupByEmail = os
  .route({
    method: 'GET',
    path: '/users.lookupByEmail',
    tags: ['users'],
    description: 'Find a user with an email address.',
    successDescription: 'Typical success response',
  })
  .input(v.object({ token: v.string(), email: v.string() }))
  .output(
    v.pipe(
      v.looseObject({ ok: DefsOkTrueSchema, user: ObjsUserSchema }),
      v.description('Schema for successful response from users.lookupByEmail method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
