import { os } from '@orpc/server'
import { AuthGetRequestSchema, AuthGetResponseSchema } from '../components'

export const postAuthGet = os
  .route({
    method: 'POST',
    path: '/auth/get',
    tags: ['plaid'],
    summary: 'Retrieve auth data',
    description:
      "The `/auth/get` endpoint returns the bank account and bank identification numbers (such as routing numbers, for US accounts) associated with an Item's checking and savings accounts, along with high-level account data and balances when available.\n\nNote: This request may take some time to complete if `auth` was not specified as an initial product when creating the Item. This is because Plaid must communicate directly with the institution to retrieve the data.\n\nVersioning note: In API version 2017-03-08, the schema of the `numbers` object returned by this endpoint is substantially different. For details, see [Plaid API versioning](https://plaid.com/docs/api/versioning/#version-2018-05-22).",
    successDescription: 'success',
  })
  .input(AuthGetRequestSchema)
  .output(AuthGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
