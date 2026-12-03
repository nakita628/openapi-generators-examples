import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      cursor: z
        .string()
        .meta({ description: 'Return the page of entries after this one.' })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .meta({
          description:
            'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        })
        .exactOptional(),
      'status.in': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['active', 'archived'])),
        )
        .meta({
          description:
            'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
        })
        .exactOptional(),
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
    z.object({
      external_account_id: z
        .string()
        .meta({ description: 'The identifier of the External Account.' }),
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
    z.object({
      external_account_id: z.string().meta({ description: 'The external account identifier.' }),
      description: z
        .string()
        .min(1)
        .max(200)
        .meta({ description: 'The description you choose to give the external account.' })
        .exactOptional(),
      status: z
        .enum(['active', 'archived'])
        .meta({ description: 'The status of the External Account.' })
        .exactOptional(),
    }),
  )
  .output(ExternalAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
