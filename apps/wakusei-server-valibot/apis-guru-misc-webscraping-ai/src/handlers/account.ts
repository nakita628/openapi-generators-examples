import { os } from '@orpc/server'
import { AccountSchema } from '../components'

export const getAccount = os
  .route({
    method: 'GET',
    path: '/account',
    tags: ['Account'],
    summary: 'Information about your account calls quota',
    description: 'Always returns JSON',
    successDescription: 'Success',
  })
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
