import { os } from '@orpc/server'
import * as v from 'valibot'
import { EstimateSchema } from '../components'

export const postEstimatesCreateSubscriptionForItems = os
  .route({
    method: 'POST',
    path: '/estimates/create_subscription_for_items',
    tags: ['estimates'],
    summary: 'Estimate for creating a customer and subscription',
    description:
      'Generates an estimate for creating a subscription when the customer does not exist in Chargebee. This estimate API can be called when the customer has not yet signed up and you want to preview how a new subscription would look like for them.  \n**Note:**\nEstimate operations do not make any changes in Chargebee; hence this API does not create an actual `customer`\nor `subscription`\nrecord.\n\nThe response contains one or more of the following objects:\n\n* `subscription_estimate`: The subscription details like the status of the subscription (such as `in_trial` or `active`), next billing date, and so on.\n* `invoice_estimate`:The details of the immediate invoice, if there is one. If the subscription is created in `trial`/`future` states, `invoice_estimate` is unavailable as no immediate invoice is generated.\n* `next_invoice_estimate`:This is returned when an immediate invoice is not generated. It contains the details of the invoice that will be generated on the next billing date of the subscription.\n* `unbilled_charge_estimates`: This contains the details of charges that have not been invoiced. This is returned only if the `invoice_immediately` parameter is set to `false`.\n',
  })
  .output(
    v.pipe(
      v.object({
        estimate: v.pipe(EstimateSchema, v.description('Resource object representing estimate\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEstimatesPaymentSchedules = os
  .route({
    method: 'POST',
    path: '/estimates/payment_schedules',
    tags: ['estimates'],
    summary: 'Create a payment schedule estimate',
    description:
      'Generates an estimate without creating a payment schedule. This endpoint can be called when you want to preview details of a new payment schedule before actually creating one.\n',
  })
  .output(
    v.pipe(
      v.object({
        estimate: v.pipe(EstimateSchema, v.description('Resource object representing estimate\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEstimatesCreateInvoiceForItems = os
  .route({
    method: 'POST',
    path: '/estimates/create_invoice_for_items',
    tags: ['estimates'],
    summary: 'Create invoice for items estimate',
    description:
      'This endpoint creates an invoice estimate for non-recurring items.\n\nYou can optionally override the line item name and description displayed on the invoice for charge-item prices and one-time charges. These overrides are reflected in the returned invoice estimate.\n',
  })
  .output(
    v.pipe(
      v.object({
        estimate: v.pipe(EstimateSchema, v.description('Resource object representing estimate\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEstimatesGiftSubscriptionForItems = os
  .route({
    method: 'POST',
    path: '/estimates/gift_subscription_for_items',
    tags: ['estimates'],
    summary: 'Gift subscription estimate for items',
    description:
      'This endpoint generates an estimate for a subscription that is intended to be a gift. The estimate provides details about the gift sender, gift recipient, address details of the recipient, and the type and details of subscription items included in the gift.\n',
  })
  .output(
    v.pipe(
      v.object({
        estimate: v.pipe(EstimateSchema, v.description('Resource object representing estimate\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEstimatesUpdateSubscriptionForItems = os
  .route({
    method: 'POST',
    path: '/estimates/update_subscription_for_items',
    tags: ['estimates'],
    summary: 'Estimate for updating a subscription',
    description:
      'Returns an estimate for updating a subscription.\n\nIn the response,\n\n* [subscription_estimate](/docs/api/estimates/estimate-object): The details of the changed subscription such as `status`, next billing date, and so on.\n* [invoice_estimate](/docs/api/estimates/estimate-object):The details of the immediate invoice, if it is generated. An immediate invoice is not generated when:\n  * `end_of_term` parameter is true\n  * `prorate` parameter is `false`\n  * No changes are made to the plan item prices or addon item prices in `subscription_items`.\n  * For changes such as [quantity downgrades](https://www.chargebee.com/docs/proration.html#proration-mechanism_plan-quantity-downgrade-paid-invoice).\n* [next_invoice_estimate](/docs/api/estimates/estimate-object):The details of the invoice to be generated later (if any) on the occasion that no immediate invoice has been generated.\n* [credit_note_estimates](/docs/api/estimates/estimate-object):The list of credit notes (if any) generated during this operation.\n* [unbilled_charge_estimates](/docs/api/estimates/estimate-object): The details of charges that have not been invoiced. This is returned only if the `invoice_immediately` parameter is set to `false`.\n\nThe following conditions must be met or **tax calculation** is ignored:\n\n* The `taxability` [attribute](/docs/api/customers/customer-object#taxability) for the customer is `true`.\n* Necessary parameters for tax calculation such as the following are passed: `billing_address`, `shipping_address`, `customer[vat_number]`\n',
  })
  .output(
    v.pipe(
      v.object({
        estimate: v.pipe(EstimateSchema, v.description('Resource object representing estimate\n')),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
