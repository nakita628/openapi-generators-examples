import { os } from '@orpc/server'
import { type } from 'arktype'

export const getBasicAuthUserPasswd = os
  .route({
    method: 'GET',
    path: '/basic-auth/{user}/{passwd}',
    tags: ['Auth'],
    summary: 'Prompts the user for authorization using HTTP Basic Auth.',
    successDescription: 'Sucessful authentication.',
  })
  .input(type({ user: type('string'), passwd: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
