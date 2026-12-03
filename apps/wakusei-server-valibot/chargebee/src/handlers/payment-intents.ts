import { os } from '@orpc/server'
import * as v from 'valibot'
import { PaymentIntentSchema } from '../components'

export const getPaymentIntentsPaymentIntentId = os
  .route({
    method: 'GET',
    path: '/payment_intents/{payment-intent-id}',
    tags: ['payment_intents'],
    summary: 'Retrieve a payment intent',
    description: 'Retrieves the PaymentIntent resource.\n',
  })
  .input(v.object({ 'payment-intent-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        payment_intent: v.pipe(
          PaymentIntentSchema,
          v.description('Resource object representing payment_intent\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentIntentsPaymentIntentId = os
  .route({
    method: 'POST',
    path: '/payment_intents/{payment-intent-id}',
    tags: ['payment_intents'],
    summary: 'Update a payment intent',
    description:
      'Updating properties on a PaymentIntent object. All the subsequent 3DS transaction attempts will have the updated values.\n',
  })
  .input(v.object({ 'payment-intent-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        payment_intent: v.pipe(
          PaymentIntentSchema,
          v.description('Resource object representing payment_intent\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentIntents = os
  .route({
    method: 'POST',
    path: '/payment_intents',
    tags: ['payment_intents'],
    summary: 'Create a payment intent',
    description:
      'Creates a PaymentIntent object. This is to be used with Chargebee.js API to complete the 3DS flow for new or stored cards.\n\nWhile creating, specify the appropriate gateway account and amount. Exact amount can be estimated using our [Estimate API](/docs/api/estimates).\n\n#### Customer resource lookup and creation\n\nWhen [customer[id]](/docs/api/payment_intents/create-a-payment-intent#customer_id) is provided for this operation, it is looked up by Chargebee, and if found, the payment_intent is created for it. If not found, the `payment_intent` is created without any customer association and will be available for any customer.\n\n##### Multiple business entities\n\nIf multiple [business entities](/docs/api/advanced-features) are created for the site, the customer resource lookup and creation happen within the [context](/docs/api/advanced-features) of the business entity [specified](/docs/api/advanced-features#mbe-header-main) in this API call. If no business entity is specified, the customer resource lookup is performed within the [site context](/docs/api/advanced-features), and if not found, the resource is created for the [default business entity](/docs/api/advanced-features) of the site.\n',
  })
  .output(
    v.pipe(
      v.object({
        payment_intent: v.pipe(
          PaymentIntentSchema,
          v.description('Resource object representing payment_intent\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
