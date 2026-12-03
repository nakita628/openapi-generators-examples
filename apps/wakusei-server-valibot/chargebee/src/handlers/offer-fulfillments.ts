import { os } from '@orpc/server'
import * as v from 'valibot'
import { HostedPageSchema, OfferFulfillmentSchema } from '../components'

export const postOfferFulfillments = os
  .route({
    method: 'POST',
    path: '/offer_fulfillments',
    tags: ['offer_fulfillments'],
    summary: 'Create an offer fulfillment',
    description:
      "This API notifies that a user has accepted an offer, logs an accepted event immediately for reporting, and triggers a backend processing depending on the offer's processing_type.\nYou can call this API when a user accepts an offer (e.g., the user clicked Accept Offer or a similar confirmation).\nThis API will record an accepted event as soon as the API is called and initiate the appropriate fulfillment mechanism according to `processing_type`:\n\n* `billing_update`: Initiates subscription or billing record updates (e.g., applying a discount or changing a plan) asynchronously.\n* `checkout`: Returns a `hosted_page` object in the response, which contains a URL to render the hosted checkout flow.\n* `url_redirect`: Returns a redirect_url. You are responsible for managing fulfillment on your end and must call the Update Offer Fulfillment API to report either completion or failure.\n* `webhook`: Sends a webhook, and you must also manage fulfillment on your end. Be sure to call the Update Offer Fulfillment API to report completion or failure.\n* `email`: Sends an email containing the offer details as configured. You are responsible for handling fulfillment on your side and must call the Update Offer Fulfillment API to report completion or failure. You can poll the Retrieve Offer Fulfillment endpoint for final status on `billing_update` and `checkout flows`. Upon actual fulfillment completion, the system logs a `fulfilled` event and sends notifications (webhook, Slack, email, Segment) as configured.\n",
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .output(
    v.pipe(
      v.object({
        offer_fulfillment: v.pipe(
          OfferFulfillmentSchema,
          v.description('Represents the fulfillment created for the offer.\n'),
        ),
        hosted_page: v.optional(
          v.pipe(
            HostedPageSchema,
            v.description(
              "Represents the hosted page created for the offer. This is returned only if the selected offer option's `processing_type`\nis checkout.\n",
            ),
          ),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOfferFulfillmentsOfferFulfillmentId = os
  .route({
    method: 'GET',
    path: '/offer_fulfillments/{offer-fulfillment-id}',
    tags: ['offer_fulfillments'],
    summary: 'Retrieve an offer fulfillment',
    description:
      'This API is used to retrieve the fulfillment record. This is typically used to check the latest status of an asynchronous offer fulfillment. You can use this after creating an offer fulfillment (billing update or checkout).\n',
  })
  .input(v.object({ 'offer-fulfillment-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        offer_fulfillment: v.pipe(
          OfferFulfillmentSchema,
          v.description('Represents the fulfillment created for the offer.\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOfferFulfillmentsOfferFulfillmentId = os
  .route({
    method: 'POST',
    path: '/offer_fulfillments/{offer-fulfillment-id}',
    tags: ['offer_fulfillments'],
    summary: 'Update an offer fulfillment',
    description:
      'This API is used to update the status of offer fulfillment for the processing types `url_redirect`, `webhook` and `email` as Chargebee cannot automatically fulfill these offers.\n\nIf `status = failed`, you must include a `failure_reason` to explain why the fulfillment did not succeed. The system logs a `fulfilled` event when `status = completed` or a `failed` event when `status = failed`.\n\n**Note** : If the offer fulfillment is not marked as completed or failed within 7 days, Chargebee will mark the offer fulfillment as failed with the error code as `external_fulfillment_failed`.\n',
  })
  .input(v.object({ 'offer-fulfillment-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        offer_fulfillment: v.pipe(
          OfferFulfillmentSchema,
          v.description('Represents the fulfillment created for the offer.\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
