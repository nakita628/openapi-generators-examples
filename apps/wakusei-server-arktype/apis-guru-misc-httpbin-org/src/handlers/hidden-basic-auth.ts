import { os } from '@orpc/server'
import { type } from 'arktype'

export const getHiddenBasicAuthUserPasswd = os
  .route({
    method: 'GET',
    path: '/hidden-basic-auth/{user}/{passwd}',
    tags: ['Auth'],
    summary: 'Prompts the user for authorization using HTTP Basic Auth.',
    successDescription: 'Sucessful authentication.',
  })
  .input(type({ user: type('string'), passwd: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
