import { os } from '@orpc/server'
import * as z from 'zod'
import { EventSchema, EventSearchResponseSchema } from '../components'

export const getEvent = os
  .route({
    method: 'GET',
    path: '/event',
    tags: ['event'],
    description:
      'This method returns paginated results containing all eBay events for the specified marketplace. Request headers This method uses the X-EBAY-C-ENDUSERCTX request header to support revenue sharing for eBay Partner Networks and to improve the accuracy of shipping and delivery time estimations. For details see, Request headers in the Buying Integration Guide. Restrictions This method can return a maximum of 10,000 items. For a list of supported sites and other restrictions, see API Restrictions. eBay Partner Network: In order to receive a commission for your sales, you must use the URL returned in the itemAffiliateWebUrl field to forward your buyer to the ebay.com site.',
  })
  .input(z.object({ limit: z.string().exactOptional(), offset: z.string().exactOptional() }))
  .output(EventSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventEventId = os
  .route({
    method: 'GET',
    path: '/event/{event_id}',
    tags: ['event'],
    description:
      'This method retrieves the details for an eBay event. The result set contains detailed information associated with the specified event ID, such as applicable coupons, start and end dates, and event terms. Request headers This method uses the X-EBAY-C-ENDUSERCTX request header to support revenue sharing for eBay Partner Networks and to improve the accuracy of shipping and delivery time estimations. For details see, Request headers in the Buying Integration Guide. Restrictions This method can return a maximum of 10,000 items. For a list of supported sites and other restrictions, see API Restrictions. eBay Partner Network: In order to receive a commission for your sales, you must use the URL returned in the itemAffiliateWebUrl field to forward your buyer to the ebay.com site.',
  })
  .input(z.object({ event_id: z.string() }))
  .output(EventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
