import { os } from '@orpc/server'
import * as v from 'valibot'
import { PricingPageSessionSchema } from '../components'

export const postPricingPageSessionsCreateForExistingSubscription = os
  .route({
    method: 'POST',
    path: '/pricing_page_sessions/create_for_existing_subscription',
    tags: ['pricing_page_sessions'],
    summary: 'Create pricing page for existing subscription',
    description:
      "This endpoint streamlines the generation of a pricing page session to enable subscription [upgrade](https://www.chargebee.com/docs/2.0/proration.html#introduction_proration)\n, and [downgrade](https://www.chargebee.com/docs/2.0/proration.html#introduction_proration)\nworkflows using Chargebee's hosted pricing pages ([Atomic Pricing](https://www.atomicpricing.com/)\n). By providing a subscription ID as a parameter, you will obtain a hosted pricing page session URL.  \nNote: [Full access key](https://www.chargebee.com/docs/api_keys.html#types-of-api-keys_full-access-key)\nauthentication is needed for this API request.\n",
  })
  .output(
    v.pipe(
      v.object({
        pricing_page_session: v.pipe(
          PricingPageSessionSchema,
          v.description('Resource object representing pricing_page_session\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPricingPageSessionsCreateForNewSubscription = os
  .route({
    method: 'POST',
    path: '/pricing_page_sessions/create_for_new_subscription',
    tags: ['pricing_page_sessions'],
    summary: 'Create pricing page for new subscription',
    description:
      "This endpoint streamlines the generation of a pricing page session to enable new subscription creation workflows using Chargebee's hosted pricing pages ([Atomic Pricing](https://www.atomicpricing.com/)\n). By providing a subscription ID and/or customer ID as a parameter, you'll obtain a pricing page session URL.  \nNote: [Full access key](https://www.chargebee.com/docs/api_keys.html#types-of-api-keys_full-access-key)\nauthentication is needed for this API request.\n",
  })
  .output(
    v.pipe(
      v.object({
        pricing_page_session: v.pipe(
          PricingPageSessionSchema,
          v.description('Resource object representing pricing_page_session\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
