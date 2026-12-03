import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, ObjsUserSchema } from '../components'

export const getUsersLookupByEmail = os
  .route({
    method: 'GET',
    path: '/users.lookupByEmail',
    tags: ['users'],
    description: 'Find a user with an email address.',
    successDescription: 'Typical success response',
  })
  .input(type({ token: type('string'), email: type('string') }))
  .output(
    type({ ok: DefsOkTrueSchema, user: ObjsUserSchema, '+': 'delete' }).describe(
      'Schema for successful response from users.lookupByEmail method',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
