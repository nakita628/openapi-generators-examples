import { os } from '@orpc/server'
import * as z from 'zod'
import { BillingInfoListSchema, BillingInfoSchema, BudgetSchema } from '../components'

export const getBillinginfo = os
  .route({
    method: 'GET',
    path: '/billinginfo',
    tags: ['billingInfo'],
    description:
      'Retrieves a list of billing information for all accounts of the authenticated user.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
  )
  .output(BillingInfoListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBillinginfoAccountId = os
  .route({
    method: 'GET',
    path: '/billinginfo/{accountId}',
    tags: ['billingInfo'],
    description: 'Returns the billing information for one account specified by account ID.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      accountId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
  )
  .output(BillingInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBillinginfoAccountIdBillingId = os
  .route({
    method: 'GET',
    path: '/billinginfo/{accountId}/{billingId}',
    tags: ['budget'],
    description:
      'Returns the budget information for the adgroup specified by the accountId and billingId.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      accountId: z.string(),
      billingId: z.string(),
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
  )
  .output(BudgetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBillinginfoAccountIdBillingId = os
  .route({
    method: 'PUT',
    path: '/billinginfo/{accountId}/{billingId}',
    tags: ['budget'],
    description:
      'Updates the budget amount for the budget of the adgroup specified by the accountId and billingId, with the budget amount in the request.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      accountId: z.string(),
      billingId: z.string(),
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      budgetAmount: z
        .string()
        .meta({
          description:
            'The daily budget amount in unit amount of the account currency to apply for the billingId provided. This is required for update requests.',
        })
        .exactOptional(),
      currencyCode: z
        .string()
        .meta({ description: 'The currency code for the buyer. This cannot be altered here.' })
        .exactOptional(),
      id: z
        .string()
        .meta({ description: 'The unique id that describes this item.' })
        .exactOptional(),
      kind: z
        .string()
        .default('adexchangebuyer#budget')
        .meta({ description: 'The kind of the resource, i.e. "adexchangebuyer#budget".' })
        .exactOptional(),
    }),
  )
  .output(BudgetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchBillinginfoAccountIdBillingId = os
  .route({
    method: 'PATCH',
    path: '/billinginfo/{accountId}/{billingId}',
    tags: ['budget'],
    description:
      'Updates the budget amount for the budget of the adgroup specified by the accountId and billingId, with the budget amount in the request. This method supports patch semantics.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      accountId: z.string(),
      billingId: z.string(),
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      budgetAmount: z
        .string()
        .meta({
          description:
            'The daily budget amount in unit amount of the account currency to apply for the billingId provided. This is required for update requests.',
        })
        .exactOptional(),
      currencyCode: z
        .string()
        .meta({ description: 'The currency code for the buyer. This cannot be altered here.' })
        .exactOptional(),
      id: z
        .string()
        .meta({ description: 'The unique id that describes this item.' })
        .exactOptional(),
      kind: z
        .string()
        .default('adexchangebuyer#budget')
        .meta({ description: 'The kind of the resource, i.e. "adexchangebuyer#budget".' })
        .exactOptional(),
    }),
  )
  .output(BudgetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
