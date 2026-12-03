import { os } from '@orpc/server'
import { type } from 'arktype'

export const getUsersIdentity = os
  .route({
    method: 'GET',
    path: '/users.identity',
    tags: ['users'],
    description: "Get a user's identity.",
    successDescription: 'You will receive at a minimum the following information:',
  })
  .input(type({ 'token?': type('string') }))
  .output(type('unknown').describe('Schema for successful response from users.identity method'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
