import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CreateAnExternalAccountParametersSchema,
  ExternalAccountListSchema,
  ExternalAccountSchema,
} from '../components'

export const getExternalAccounts = os
  .route({
    method: 'GET',
    path: '/external_accounts',
    summary: 'List External Accounts',
    successDescription: 'External Account List',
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
      'status.in': v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['active', 'archived'])),
          ),
          v.description(
            'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
          ),
        ),
      ),
    }),
  )
  .output(ExternalAccountListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExternalAccounts = os
  .route({
    method: 'POST',
    path: '/external_accounts',
    summary: 'Create an External Account',
    successDescription: 'External Account',
  })
  .input(CreateAnExternalAccountParametersSchema)
  .output(ExternalAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExternalAccountsExternalAccountId = os
  .route({
    method: 'GET',
    path: '/external_accounts/{external_account_id}',
    summary: 'Retrieve an External Account',
    successDescription: 'External Account',
  })
  .input(
    v.object({
      external_account_id: v.pipe(
        v.string(),
        v.description('The identifier of the External Account.'),
      ),
    }),
  )
  .output(ExternalAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchExternalAccountsExternalAccountId = os
  .route({
    method: 'PATCH',
    path: '/external_accounts/{external_account_id}',
    summary: 'Update an External Account',
    successDescription: 'External Account',
  })
  .input(
    v.object({
      external_account_id: v.pipe(v.string(), v.description('The external account identifier.')),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
          v.description('The description you choose to give the external account.'),
        ),
      ),
      status: v.optional(
        v.pipe(
          v.picklist(['active', 'archived']),
          v.description('The status of the External Account.'),
        ),
      ),
    }),
  )
  .output(ExternalAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
