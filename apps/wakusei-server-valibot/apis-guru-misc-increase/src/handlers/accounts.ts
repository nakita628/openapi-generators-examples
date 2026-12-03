import { os } from '@orpc/server'
import * as v from 'valibot'
import { AccountListSchema, AccountSchema, CreateAnAccountParametersSchema } from '../components'

export const getAccounts = os
  .route({
    method: 'GET',
    path: '/accounts',
    summary: 'List Accounts',
    successDescription: 'Account List',
  })
  .input(
    v.object({
      cursor: v.optional(
        v.pipe(v.string(), v.description('Return the page of entries after this one.')),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          v.description(
            'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          ),
        ),
      ),
      entity_id: v.optional(
        v.pipe(
          v.string(),
          v.description('Filter Accounts for those belonging to the specified Entity.'),
        ),
      ),
      status: v.optional(
        v.pipe(
          v.picklist(['open', 'closed']),
          v.description('Filter Accounts for those with the specified status.'),
        ),
      ),
    }),
  )
  .output(AccountListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccounts = os
  .route({
    method: 'POST',
    path: '/accounts',
    summary: 'Create an Account',
    successDescription: 'Account',
  })
  .input(CreateAnAccountParametersSchema)
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsAccountId = os
  .route({
    method: 'GET',
    path: '/accounts/{account_id}',
    summary: 'Retrieve an Account',
    successDescription: 'Account',
  })
  .input(
    v.object({
      account_id: v.pipe(v.string(), v.description('The identifier of the Account to retrieve.')),
    }),
  )
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAccountsAccountId = os
  .route({
    method: 'PATCH',
    path: '/accounts/{account_id}',
    summary: 'Update an Account',
    successDescription: 'Account',
  })
  .input(
    v.object({
      account_id: v.pipe(v.string(), v.description('The identifier of the Account to update.')),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
          v.description('The new name of the Account.'),
        ),
      ),
    }),
  )
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountsAccountIdClose = os
  .route({
    method: 'POST',
    path: '/accounts/{account_id}/close',
    summary: 'Close an Account',
    successDescription: 'Account',
  })
  .input(
    v.object({
      account_id: v.pipe(v.string(), v.description('The identifier of the Account to close.')),
    }),
  )
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
