import { os } from '@orpc/server'
import { AccountSchema } from '../components'

export const getAccount = os
  .route({
    method: 'GET',
    path: '/account',
    tags: ['Identity'],
    summary: 'List the account for the authenticated user',
    successDescription: "User details for caller's user",
  })
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
