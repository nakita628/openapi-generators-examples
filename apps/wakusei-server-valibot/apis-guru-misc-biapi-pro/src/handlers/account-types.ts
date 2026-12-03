import { os } from '@orpc/server'
import * as v from 'valibot'
import { AccountTypeSchema } from '../components'

export const getAccountTypes = os
  .route({
    method: 'GET',
    path: '/account_types',
    tags: ['Banks'],
    summary: 'Get account types',
    successDescription: 'accounttypes',
  })
  .input(v.object({ expand: v.optional(v.string()) }))
  .output(
    v.object({
      accounttypes: v.array(AccountTypeSchema),
      total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountTypesIdAccountType = os
  .route({
    method: 'GET',
    path: '/account_types/{id_account_type}',
    tags: ['Banks'],
    summary: 'Get an account type',
    successDescription: 'Successful GET on AccountType resource',
  })
  .input(
    v.object({
      id_account_type: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      expand: v.optional(v.string()),
    }),
  )
  .output(AccountTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
