import { os } from '@orpc/server'
import * as z from 'zod'
import { DealItemSearchResponseSchema } from '../components'

export const getDealItem = os
  .route({
    method: 'GET',
    path: '/deal_item',
    tags: ['deal_item'],
    description:
      'This method retrieves a paginated set of deal items. The result set contains all deal items associated with the specified search criteria and marketplace ID. Request headers This method uses the X-EBAY-C-ENDUSERCTX request header to support revenue sharing for eBay Partner Networks and to improve the accuracy of shipping and delivery time estimations. For details see, Request headers in the Buying Integration Guide. Restrictions This method can return a maximum of 10,000 items. For a list of supported sites and other restrictions, see API Restrictions. eBay Partner Network: In order to receive a commission for your sales, you must use the URL returned in the itemAffiliateWebUrl field to forward your buyer to the ebay.com site.',
  })
  .input(
    z.object({
      category_ids: z.string().exactOptional(),
      commissionable: z.string().exactOptional(),
      delivery_country: z.string().exactOptional(),
      limit: z.string().exactOptional(),
      offset: z.string().exactOptional(),
    }),
  )
  .output(DealItemSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
