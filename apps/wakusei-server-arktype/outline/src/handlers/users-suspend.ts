import { os } from '@orpc/server'
import { type } from 'arktype'
import { PolicySchema, UserSchema } from '../components'

export const postUsersSuspend = os
  .route({
    method: 'POST',
    path: '/users.suspend',
    tags: ['Users'],
    summary: 'Suspend a user',
    description:
      'Suspending a user prevents the user from signing in. Users that are suspended are also not counted against billing totals in the hosted version.',
  })
  .input(type({ id: type('string.uuid').describe('Unique identifier for the user.') }))
  .output(type({ 'data?': UserSchema, 'policies?': type(PolicySchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
