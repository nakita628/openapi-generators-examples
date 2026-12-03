import { os } from '@orpc/server'
import {
  AuthGetRequestSchema,
  AuthGetResponseSchema,
  AuthVerifyRequestSchema,
  AuthVerifyResponseSchema,
} from '../components'

export const postAuthGet = os
  .route({
    method: 'POST',
    path: '/auth/get',
    tags: ['plaid'],
    summary: 'Retrieve auth data',
    description:
      "The `/auth/get` endpoint returns the bank account and bank identification numbers (such as routing numbers, for US accounts) associated with an Item's checking, savings, and cash management accounts, along with high-level account data and balances when available.\n\nVersioning note: In API version 2017-03-08, the schema of the `numbers` object returned by this endpoint is substantially different. For details, see [Plaid API versioning](https://plaid.com/docs/api/versioning/#version-2018-05-22).",
    successDescription: 'success',
  })
  .input(AuthGetRequestSchema)
  .output(AuthGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthVerify = os
  .route({
    method: 'POST',
    path: '/auth/verify',
    tags: ['plaid'],
    summary: 'Verify auth data',
    description:
      "The `/auth/verify` endpoint verifies bank account and routing numbers and (optionally) account owner names against Plaid's database via [Database Auth](https://plaid.com/docs/auth/coverage/database-auth/). It can be used to verify account numbers that were not collected via the Plaid Link flow.\n\nThis endpoint is currently in Early Availability; contact sales or your Plaid account manager to request access.",
    successDescription: 'success',
  })
  .input(AuthVerifyRequestSchema)
  .output(AuthVerifyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
