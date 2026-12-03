import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      id: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .meta({ examples: ['id1,id2,id3'] }),
        )
        .exactOptional(),
      state: z.string().exactOptional(),
      state__is_not: z.string().exactOptional(),
      managing_account: z.string().exactOptional(),
      billable: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      external_ref: z.string().exactOptional(),
      name: z.string().exactOptional(),
    }),
  )
  .output(z.array(AccountSchema))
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
  .input(z.object({ id: z.string().meta({ description: '' }) }))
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
  .input(z.object({ id: z.string().meta({ description: '' }) }))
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
  .input(z.object({ id: z.string().meta({ description: '' }) }))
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
  .input(z.object({ id: z.string().meta({ description: '' }) }))
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
