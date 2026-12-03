import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      alt: v.optional(v.literal('json')),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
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
    v.object({
      accountId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      alt: v.optional(v.literal('json')),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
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
    v.object({
      accountId: v.string(),
      billingId: v.string(),
      alt: v.optional(v.literal('json')),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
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
    v.object({
      accountId: v.string(),
      billingId: v.string(),
      alt: v.optional(v.literal('json')),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
      budgetAmount: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The daily budget amount in unit amount of the account currency to apply for the billingId provided. This is required for update requests.',
          ),
        ),
      ),
      currencyCode: v.optional(
        v.pipe(
          v.string(),
          v.description('The currency code for the buyer. This cannot be altered here.'),
        ),
      ),
      id: v.optional(v.pipe(v.string(), v.description('The unique id that describes this item.'))),
      kind: v.optional(
        v.pipe(
          v.optional(v.string(), 'adexchangebuyer#budget'),
          v.description('The kind of the resource, i.e. "adexchangebuyer#budget".'),
        ),
      ),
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
    v.object({
      accountId: v.string(),
      billingId: v.string(),
      alt: v.optional(v.literal('json')),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
      budgetAmount: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The daily budget amount in unit amount of the account currency to apply for the billingId provided. This is required for update requests.',
          ),
        ),
      ),
      currencyCode: v.optional(
        v.pipe(
          v.string(),
          v.description('The currency code for the buyer. This cannot be altered here.'),
        ),
      ),
      id: v.optional(v.pipe(v.string(), v.description('The unique id that describes this item.'))),
      kind: v.optional(
        v.pipe(
          v.optional(v.string(), 'adexchangebuyer#budget'),
          v.description('The kind of the resource, i.e. "adexchangebuyer#budget".'),
        ),
      ),
    }),
  )
  .output(BudgetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
