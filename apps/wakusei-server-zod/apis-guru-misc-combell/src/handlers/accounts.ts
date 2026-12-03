import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AccountDetailSchema,
  AccountSchema,
  AssetTypeSchema,
  CreateAccountSchema,
} from '../components'

export const getAccounts = os
  .route({
    method: 'GET',
    path: '/accounts',
    tags: ['Accounts'],
    summary: 'Overview of accounts',
    successDescription: 'Success',
  })
  .input(
    z.object({
      skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ description: 'The number of items to skip in the resultset.' })
        .exactOptional(),
      take: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({
          description:
            'The number of items to return in the resultset. The returned count can be equal or less than this number.',
        })
        .exactOptional(),
      asset_type: AssetTypeSchema.exactOptional(),
      identifier: z
        .string()
        .nullable()
        .meta({ description: 'Return only accounts, matching the specified identifier.' })
        .exactOptional(),
    }),
  )
  .output(z.array(AccountSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccounts = os
  .route({
    method: 'POST',
    path: '/accounts',
    tags: ['Accounts'],
    summary: 'Create a new account',
    description:
      'The creation of an account requires some background processing. There is no instant feedback of the creation status.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(CreateAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountId = os
  .route({
    method: 'GET',
    path: '/accounts/{accountId}',
    tags: ['Accounts'],
    summary: 'Get a specific account',
    successDescription: 'Success',
  })
  .input(
    z.object({
      accountId: z.string(),
      account_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ description: 'The id of the account.' }),
    }),
  )
  .output(AccountDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
