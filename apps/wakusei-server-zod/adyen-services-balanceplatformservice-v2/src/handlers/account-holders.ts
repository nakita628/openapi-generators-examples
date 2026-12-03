import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AccountHolderCapabilitySchema,
  AccountHolderInfoSchema,
  AccountHolderSchema,
  ContactDetailsSchema,
  GetTaxFormResponseSchema,
  PaginatedBalanceAccountsResponseSchema,
  TaxFormSummaryResponseSchema,
  TransactionRulesResponseSchema,
  VerificationDeadlineSchema,
} from '../components'

export const postAccountHolders = os
  .route({
    method: 'POST',
    path: '/accountHolders',
    tags: ['Account holders'],
    summary: 'Create an account holder',
    description:
      'Creates an account holder linked to a [legal entity](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/legalEntities).\n\n',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(AccountHolderInfoSchema)
  .output(AccountHolderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountHoldersId = os
  .route({
    method: 'GET',
    path: '/accountHolders/{id}',
    tags: ['Account holders'],
    summary: 'Get an account holder',
    description: 'Returns an account holder.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(z.object({ id: z.string() }))
  .output(AccountHolderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAccountHoldersId = os
  .route({
    method: 'PATCH',
    path: '/accountHolders/{id}',
    tags: ['Account holders'],
    summary: 'Update an account holder',
    description:
      'Updates an account holder. When updating an account holder resource, if a parameter is not provided in the request, it is left unchanged.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    z.object({
      id: z.string(),
      balancePlatform: z
        .string()
        .meta({
          description:
            'The unique identifier of the [balance platform](https://docs.adyen.com/api-explorer/#/balanceplatform/latest/get/balancePlatforms/{id}__queryParam_id) to which the account holder belongs. Required in the request if your API credentials can be used for multiple balance platforms.',
        })
        .exactOptional(),
      capabilities: z
        .record(z.string(), AccountHolderCapabilitySchema)
        .meta({
          description:
            'Contains key-value pairs that specify the actions that an account holder can do in your platform. The key is a capability required for your integration. For example, **issueCard** for Issuing. The value is an object containing the settings for the capability.',
        })
        .exactOptional(),
      contactDetails: ContactDetailsSchema.exactOptional(),
      description: z
        .string()
        .max(300)
        .meta({ description: 'Your description for the account holder.' })
        .exactOptional(),
      metadata: z
        .record(z.string(), z.string())
        .meta({
          description:
            'A set of key and value pairs for general use.\nThe keys do not have specific names and may be used for storing miscellaneous data as desired.\n> Note that during an update of metadata, the omission of existing key-value pairs will result in the deletion of those key-value pairs.',
        })
        .exactOptional(),
      migratedAccountHolderCode: z
        .string()
        .meta({
          description:
            'The unique identifier of the migrated account holder in the classic integration.',
          readOnly: true,
        })
        .exactOptional(),
      primaryBalanceAccount: z
        .string()
        .meta({
          description:
            "The ID of the account holder's primary balance account. By default, this is set to the first balance account that you create for the account holder. To assign a different balance account, send a PATCH request.",
        })
        .exactOptional(),
      reference: z
        .string()
        .max(150)
        .meta({ description: 'Your reference for the account holder.' })
        .exactOptional(),
      status: z
        .enum(['active', 'closed', 'suspended'])
        .meta({
          description:
            'The status of the account holder.\n\nPossible values: \n\n * **active**: The account holder is active and allowed to use its capabilities. This is the initial status for account holders and balance accounts. You can change this status to **suspended** or **closed**. \n\n * **suspended**: The account holder is temporarily disabled and payouts are blocked. You can change this status to **active** or **closed**. \n\n* **closed**: The account holder and all of its capabilities are permanently disabled. This is a final status and cannot be changed.',
        })
        .exactOptional(),
      timeZone: z
        .string()
        .meta({
          description:
            'The time zone of the account holder. For example, **Europe/Amsterdam**.\nDefaults to the time zone of the balance platform if no time zone is set. For possible values, see the [list of time zone codes](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).',
        })
        .exactOptional(),
      verificationDeadlines: z
        .array(VerificationDeadlineSchema)
        .meta({
          description:
            'List of verification deadlines and the capabilities that will be disallowed if verification errors are not resolved.',
          readOnly: true,
        })
        .exactOptional(),
    }),
  )
  .output(AccountHolderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountHoldersIdBalanceAccounts = os
  .route({
    method: 'GET',
    path: '/accountHolders/{id}/balanceAccounts',
    tags: ['Account holders'],
    summary: 'Get all balance accounts of an account holder',
    description:
      'Returns a paginated list of the balance accounts associated with an account holder. To fetch multiple pages, use the query parameters. \n\nFor example, to limit the page to 5 balance accounts and skip the first 10, use `/accountHolders/{id}/balanceAccounts?limit=5&offset=10`.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    z.object({
      id: z.string(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(PaginatedBalanceAccountsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountHoldersIdTaxForms = os
  .route({
    method: 'GET',
    path: '/accountHolders/{id}/taxForms',
    tags: ['Account holders'],
    summary: 'Get a tax form',
    description:
      'Generates a tax form for account holders operating in the US. For more information, refer to US tax forms for [marketplaces](https://docs.adyen.com/marketplaces/us-tax-forms/) or [platforms](https://docs.adyen.com/platforms/us-tax-forms/) .',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    z.object({
      id: z.string(),
      formType: z.enum(['US1099k', 'US1099nec']),
      year: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      legalEntityId: z.string().exactOptional(),
    }),
  )
  .output(GetTaxFormResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountHoldersIdTransactionRules = os
  .route({
    method: 'GET',
    path: '/accountHolders/{id}/transactionRules',
    tags: ['Account holders'],
    summary: 'Get all transaction rules for an account holder',
    description: 'Returns a list of transaction rules associated with an account holder.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(z.object({ id: z.string() }))
  .output(TransactionRulesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountHoldersIdTaxFormSummary = os
  .route({
    method: 'GET',
    path: '/accountHolders/{id}/taxFormSummary',
    tags: ['Account holders'],
    summary: 'Get summary of tax forms for an account holder',
    description: 'Returns a summary of all tax forms for an account holder.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(z.object({ id: z.string(), formType: z.string() }))
  .output(TaxFormSummaryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
