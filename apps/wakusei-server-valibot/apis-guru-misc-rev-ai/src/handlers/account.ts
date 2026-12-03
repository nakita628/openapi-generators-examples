import { os } from '@orpc/server'
import { AccountSchema } from '../components'

export const getAccount = os
  .route({
    method: 'GET',
    path: '/account',
    tags: ['Account'],
    summary: 'Get Account',
    description: "Get the developer's account information",
    successDescription: 'Rev.ai Account',
  })
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
