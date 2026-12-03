import { os } from '@orpc/server'
import * as v from 'valibot'
import { AccountRequestSchema, AccountSchema } from '../components'

export const getAccounts = os
  .route({
    method: 'GET',
    path: '/accounts',
    tags: ['accounts'],
    description:
      'Retrieve a list of `Account`s.\n\nThis includes all accounts the currently authorized account\nis managing and the current account itself.',
    successDescription: 'List of: Account',
  })
  .input(
    v.object({
      id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.metadata({ examples: ['id1,id2,id3'] }),
        ),
      ),
      state: v.optional(v.string()),
      state__is_not: v.optional(v.string()),
      managing_account: v.optional(v.string()),
      billable: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      external_ref: v.optional(v.string()),
      name: v.optional(v.string()),
    }),
  )
  .output(v.array(AccountSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccounts = os
  .route({
    method: 'POST',
    path: '/accounts',
    tags: ['accounts'],
    description: 'Create a new account.',
    successStatus: 201,
    successDescription: 'Account',
  })
  .input(AccountRequestSchema)
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsId = os
  .route({
    method: 'GET',
    path: '/accounts/{id}',
    tags: ['accounts'],
    description: 'Get a single account.',
    successDescription: 'Account',
  })
  .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountsId = os
  .route({
    method: 'PUT',
    path: '/accounts/{id}',
    tags: ['accounts'],
    description: 'Update the entire account.',
    successStatus: 202,
    successDescription: 'Account',
  })
  .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountsId = os
  .route({
    method: 'DELETE',
    path: '/accounts/{id}',
    tags: ['accounts'],
    description:
      'Accounts can be deleted, when all services and configs\nare decommissioned or the account is not longer referenced\ne.g. as a `managing_account` or `billing_account`.\n\nDeleting an account will cascade to `contacts` and\n`role-assignments`.\n\nThe request will immediately fail, if the above preconditions\nare not met.',
    successDescription: 'Account',
  })
  .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAccountsId = os
  .route({
    method: 'PATCH',
    path: '/accounts/{id}',
    tags: ['accounts'],
    description: 'Update parts of an account.',
    successStatus: 202,
    successDescription: 'Account',
  })
  .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
