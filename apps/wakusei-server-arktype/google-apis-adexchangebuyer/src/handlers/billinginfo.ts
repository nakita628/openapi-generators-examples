import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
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
    type({
      accountId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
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
    type({
      accountId: type('string'),
      billingId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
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
    type({
      accountId: type('string'),
      billingId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'budgetAmount?': type('string').describe(
        'The daily budget amount in unit amount of the account currency to apply for the billingId provided. This is required for update requests.',
      ),
      'currencyCode?': type('string').describe(
        'The currency code for the buyer. This cannot be altered here.',
      ),
      'id?': type('string').describe('The unique id that describes this item.'),
      'kind?': type('string').describe('The kind of the resource, i.e. "adexchangebuyer#budget".'),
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
    type({
      accountId: type('string'),
      billingId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'budgetAmount?': type('string').describe(
        'The daily budget amount in unit amount of the account currency to apply for the billingId provided. This is required for update requests.',
      ),
      'currencyCode?': type('string').describe(
        'The currency code for the buyer. This cannot be altered here.',
      ),
      'id?': type('string').describe('The unique id that describes this item.'),
      'kind?': type('string').describe('The kind of the resource, i.e. "adexchangebuyer#budget".'),
    }),
  )
  .output(BudgetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
