import { os } from '@orpc/server'
import * as v from 'valibot'
import { EventItemSearchResponseSchema } from '../components'

export const getEventItem = os
  .route({
    method: 'GET',
    path: '/event_item',
    tags: ['event_item'],
    description:
      'This method returns a paginated set of event items. The result set contains all event items associated with the specified search criteria and marketplace ID. Request headers This method uses the X-EBAY-C-ENDUSERCTX request header to support revenue sharing for eBay Partner Networks and to improve the accuracy of shipping and delivery time estimations. For details see, Request headers in the Buying Integration Guide. Restrictions This method can return a maximum of 10,000 items. For a list of supported sites and other restrictions, see API Restrictions. eBay Partner Network: In order to receive a commission for your sales, you must use the URL returned in the itemAffiliateWebUrl field to forward your buyer to the ebay.com site.',
  })
  .input(
    v.object({
      category_ids: v.optional(v.string()),
      delivery_country: v.optional(v.string()),
      event_ids: v.string(),
      limit: v.optional(v.string()),
      offset: v.optional(v.string()),
    }),
  )
  .output(EventItemSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
