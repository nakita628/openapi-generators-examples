import { os } from '@orpc/server'
import { AccountResponseSchema } from '../components'

export const getAccount = os
  .route({
    method: 'GET',
    path: '/account',
    tags: ['Account'],
    summary: 'Show Account',
    successDescription: 'AccountResponse',
  })
  .output(AccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
