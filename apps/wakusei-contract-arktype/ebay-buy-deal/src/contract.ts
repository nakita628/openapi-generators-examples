import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  DealItemSearchResponseSchema,
  EventItemSearchResponseSchema,
  EventSchema,
  EventSearchResponseSchema,
} from './components'

export const contract = {
  getDealItem: oc
    .route({
      method: 'GET',
      path: '/deal_item',
      tags: ['deal_item'],
      description:
        'This method retrieves a paginated set of deal items. The result set contains all deal items associated with the specified search criteria and marketplace ID. Request headers This method uses the X-EBAY-C-ENDUSERCTX request header to support revenue sharing for eBay Partner Networks and to improve the accuracy of shipping and delivery time estimations. For details see, Request headers in the Buying Integration Guide. Restrictions This method can return a maximum of 10,000 items. For a list of supported sites and other restrictions, see API Restrictions. eBay Partner Network: In order to receive a commission for your sales, you must use the URL returned in the itemAffiliateWebUrl field to forward your buyer to the ebay.com site.',
    })
    .input(
      type({
        'category_ids?': type('string'),
        'commissionable?': type('string'),
        'delivery_country?': type('string'),
        'limit?': type('string'),
        'offset?': type('string'),
      }),
    )
    .output(DealItemSearchResponseSchema),
  getEvent: oc
    .route({
      method: 'GET',
      path: '/event',
      tags: ['event'],
      description:
        'This method returns paginated results containing all eBay events for the specified marketplace. Request headers This method uses the X-EBAY-C-ENDUSERCTX request header to support revenue sharing for eBay Partner Networks and to improve the accuracy of shipping and delivery time estimations. For details see, Request headers in the Buying Integration Guide. Restrictions This method can return a maximum of 10,000 items. For a list of supported sites and other restrictions, see API Restrictions. eBay Partner Network: In order to receive a commission for your sales, you must use the URL returned in the itemAffiliateWebUrl field to forward your buyer to the ebay.com site.',
    })
    .input(type({ 'limit?': type('string'), 'offset?': type('string') }))
    .output(EventSearchResponseSchema),
  getEventEventId: oc
    .route({
      method: 'GET',
      path: '/event/{event_id}',
      tags: ['event'],
      description:
        'This method retrieves the details for an eBay event. The result set contains detailed information associated with the specified event ID, such as applicable coupons, start and end dates, and event terms. Request headers This method uses the X-EBAY-C-ENDUSERCTX request header to support revenue sharing for eBay Partner Networks and to improve the accuracy of shipping and delivery time estimations. For details see, Request headers in the Buying Integration Guide. Restrictions This method can return a maximum of 10,000 items. For a list of supported sites and other restrictions, see API Restrictions. eBay Partner Network: In order to receive a commission for your sales, you must use the URL returned in the itemAffiliateWebUrl field to forward your buyer to the ebay.com site.',
    })
    .input(type({ event_id: type('string') }))
    .output(EventSchema),
  getEventItem: oc
    .route({
      method: 'GET',
      path: '/event_item',
      tags: ['event_item'],
      description:
        'This method returns a paginated set of event items. The result set contains all event items associated with the specified search criteria and marketplace ID. Request headers This method uses the X-EBAY-C-ENDUSERCTX request header to support revenue sharing for eBay Partner Networks and to improve the accuracy of shipping and delivery time estimations. For details see, Request headers in the Buying Integration Guide. Restrictions This method can return a maximum of 10,000 items. For a list of supported sites and other restrictions, see API Restrictions. eBay Partner Network: In order to receive a commission for your sales, you must use the URL returned in the itemAffiliateWebUrl field to forward your buyer to the ebay.com site.',
    })
    .input(
      type({
        'category_ids?': type('string'),
        'delivery_country?': type('string'),
        event_ids: type('string'),
        'limit?': type('string'),
        'offset?': type('string'),
      }),
    )
    .output(EventItemSearchResponseSchema),
}
