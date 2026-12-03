import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      skip: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.description('The number of items to skip in the resultset.'),
        ),
      ),
      take: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.description(
            'The number of items to return in the resultset. The returned count can be equal or less than this number.',
          ),
        ),
      ),
      asset_type: v.optional(AssetTypeSchema),
      identifier: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Return only accounts, matching the specified identifier.'),
        ),
      ),
    }),
  )
  .output(v.array(AccountSchema))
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
    v.object({
      accountId: v.string(),
      account_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('The id of the account.'),
      ),
    }),
  )
  .output(AccountDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
