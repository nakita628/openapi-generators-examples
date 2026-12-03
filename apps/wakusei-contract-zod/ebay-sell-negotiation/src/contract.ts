import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  CreateOffersRequestSchema,
  PagedEligibleItemCollectionSchema,
  SendOfferToInterestedBuyersCollectionResponseSchema,
} from './components'

export const contract = {
  getFindEligibleItems: oc
    .route({
      method: 'GET',
      path: '/find_eligible_items',
      tags: ['offer'],
      description:
        "This method evaluates a seller's current listings and returns the set of IDs that are eligible for a seller-initiated discount offer to a buyer. A listing ID is returned only when one or more buyers have shown an &quot;interest&quot; in the listing. If any buyers have shown interest in a listing, the seller can initiate a &quot;negotiation&quot; with them by calling sendOfferToInterestedBuyers, which sends all interested buyers a message that offers the listing at a discount. For details about how to create seller offers to buyers, see Sending offers to buyers.",
      successDescription: 'Success',
    })
    .input(z.object({ limit: z.string().exactOptional(), offset: z.string().exactOptional() }))
    .output(PagedEligibleItemCollectionSchema),
  postSendOfferToInterestedBuyers: oc
    .route({
      method: 'POST',
      path: '/send_offer_to_interested_buyers',
      tags: ['offer'],
      description:
        'This method sends eligible buyers offers to purchase items in a listing at a discount. When a buyer has shown interest in a listing, they become &quot;eligible&quot; to receive a seller-initiated offer to purchase the item(s). Sellers use findEligibleItems to get the set of listings that have interested buyers. If a listing has interested buyers, sellers can use this method (sendOfferToInterestedBuyers) to send an offer to the buyers who are interested in the listing. The offer gives buyers the ability to purchase the associated listings at a discounted price. For details about how to create seller offers to buyers, see Sending offers to buyers.',
      successDescription: 'Success',
    })
    .input(CreateOffersRequestSchema)
    .output(SendOfferToInterestedBuyersCollectionResponseSchema),
}
