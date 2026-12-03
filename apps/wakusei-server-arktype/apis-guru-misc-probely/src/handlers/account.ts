import { os } from '@orpc/server'
import { AccountSchema } from '../components'

export const getAccount = os
  .route({
    method: 'GET',
    path: '/account/',
    tags: ['Account'],
    summary: 'Retrieve account information',
    successDescription: 'Account data',
  })
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
