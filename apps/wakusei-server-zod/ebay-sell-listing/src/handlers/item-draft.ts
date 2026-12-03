import { os } from '@orpc/server'
import { ItemDraftResponseSchema, ItemDraftSchema } from '../components'

export const postItemDraft = os
  .route({
    method: 'POST',
    path: '/item_draft/',
    tags: ['item_draft'],
    description:
      'This call gives Partners the ability to create an eBay draft of a item for their seller using information from their site. This lets the Partner increase the exposure of items on their site and leverage the eBay user listing experience seamlessly. This experience provides guidance on pricing, aspects, etc. and recommendations that help create a listing that is complete and improves the exposure of the listing in search results. After the listing draft is created, the seller logs into their eBay account and uses the listing experience to finish the listing and publish the item on eBay.',
    successStatus: 201,
  })
  .input(ItemDraftSchema)
  .output(ItemDraftResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
