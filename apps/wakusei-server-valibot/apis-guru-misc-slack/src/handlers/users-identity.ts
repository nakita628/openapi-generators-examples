import { os } from '@orpc/server'
import * as v from 'valibot'

export const getUsersIdentity = os
  .route({
    method: 'GET',
    path: '/users.identity',
    tags: ['users'],
    description: "Get a user's identity.",
    successDescription: 'You will receive at a minimum the following information:',
  })
  .input(v.object({ token: v.optional(v.string()) }))
  .output(
    v.pipe(v.any(), v.description('Schema for successful response from users.identity method')),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
