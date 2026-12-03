import { os } from '@orpc/server'
import * as z from 'zod'
import { PagedEligibleItemCollectionSchema } from '../components'

export const getFindEligibleItems = os
  .route({
    method: 'GET',
    path: '/find_eligible_items',
    tags: ['offer'],
    description:
      "This method evaluates a seller's current listings and returns the set of IDs that are eligible for a seller-initiated discount offer to a buyer. A listing ID is returned only when one or more buyers have shown an &quot;interest&quot; in the listing. If any buyers have shown interest in a listing, the seller can initiate a &quot;negotiation&quot; with them by calling sendOfferToInterestedBuyers, which sends all interested buyers a message that offers the listing at a discount. For details about how to create seller offers to buyers, see Sending offers to buyers.",
    successDescription: 'Success',
  })
  .input(z.object({ limit: z.string().exactOptional(), offset: z.string().exactOptional() }))
  .output(PagedEligibleItemCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
