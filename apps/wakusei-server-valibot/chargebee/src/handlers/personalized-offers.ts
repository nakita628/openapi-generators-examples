import { os } from '@orpc/server'
import * as v from 'valibot'
import { BrandSchema, PersonalizedOfferSchema } from '../components'

export const postPersonalizedOffers = os
  .route({
    method: 'POST',
    path: '/personalized_offers',
    tags: ['personalized_offers'],
    summary: 'List personalized offers',
    description:
      'This API is used to retrieve a list of personalized offer(s) for a customer based on the context (such as customer or subscription details and end-user attributes). This allows you to retrieve any active offers targeted to the user.\nYou can pre-call this API as soon as you have the user context at the point of login, or can call this API at any other point in the user journey when an offer is to be shown.\n\nSystem evaluates eligibility and mapping to the right offer based on:\n\n* Customer profile and subscription information.\n* Device and browsing context.\n* Custom fields.\n* Play configurations.\n\n**Note**\n\n* Although the response is modeled as a list, the API currently returns at most one personalized offer (the best-matched offer for the user).\n* If no offers are available, the list will be empty. No error is thrown in this case; an empty result is a valid response.\n\n**Features of this API**\n\nThe List Personalized Offers endpoint allows you to:\n\n* Retrieve context-aware offers targeted to customers or end users.\n* Leverage multiple signals (profile, subscription, device/browser context, custom fields, and plays).\n* Call flexibly at login, checkout, renewal, or any point in the user journey.Handle gracefully when no offers are available (returns an empty list, not an error).\n* Support both B2C (single user per customer) and B2B (multiple end users per customer) scenarios.\n',
  })
  .output(
    v.pipe(
      v.object({
        personalized_offers: v.pipe(
          v.array(
            v.pipe(
              PersonalizedOfferSchema,
              v.description('Resource object representing personalized_offer'),
            ),
          ),
          v.description(
            'List of best offers to be shown to the customer. Currently this will always return one personalized offer. This will be empty if no best offers are found.\n',
          ),
          v.metadata({ examples: [null] }),
        ),
        brand: v.optional(
          v.pipe(BrandSchema, v.description('Resource object representing brand\n')),
        ),
        expires_at: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The timestamp until which the offer remains active. After this time, you must retrieve the offer again via the List Personalised Offers API to get the latest.\n',
          ),
          v.metadata({ examples: [null], deprecated: false }),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
