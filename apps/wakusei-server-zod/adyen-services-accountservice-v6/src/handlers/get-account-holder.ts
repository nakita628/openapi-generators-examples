import { os } from '@orpc/server'
import { GetAccountHolderRequestSchema, GetAccountHolderResponseSchema } from '../components'

export const postGetAccountHolder = os
  .route({
    method: 'POST',
    path: '/getAccountHolder',
    tags: ['Account holders'],
    summary: 'Get an account holder',
    description: 'Returns the details of an account holder.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(GetAccountHolderRequestSchema)
  .output(GetAccountHolderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
