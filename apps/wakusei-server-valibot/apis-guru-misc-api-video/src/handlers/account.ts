import { os } from '@orpc/server'
import { AccountSchema } from '../components'

export const getAccount = os
  .route({
    method: 'GET',
    path: '/account',
    tags: ['Account'],
    summary: 'Show account',
    description:
      'Deprecated. Authenticate and get a token, then you can use the bearer token here to retrieve details about your account.',
    deprecated: true,
    successDescription: 'Success',
  })
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
