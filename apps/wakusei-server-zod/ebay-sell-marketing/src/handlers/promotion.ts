import { os } from '@orpc/server'
import * as z from 'zod'
import { ItemsPagedCollectionSchema, PromotionsPagedCollectionSchema } from '../components'

export const getPromotion = os
  .route({
    method: 'GET',
    path: '/promotion',
    tags: ['promotion'],
    description:
      "This method returns a list of a seller's undeleted promotions. <p>The call returns up to 200 currently-available promotions on the specified marketplace. While the response body does not include the promotion's <b>discountRules</b> or <b>inventoryCriterion</b> containers, it does include the <b>promotionHref</b> (which you can use to retrieve the complete details of the promotion).</p>  <p>Use query parameters to sort and filter the results by the number of promotions to return, the promotion state or type, and the eBay marketplace. You can also supply keywords to limit the response to the promotions that contain that keywords in the title of the promotion.</p> <p><b>Maximum returned:</b> 200</p>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      limit: z.string().exactOptional(),
      marketplace_id: z.string(),
      offset: z.string().exactOptional(),
      promotion_status: z.string().exactOptional(),
      promotion_type: z.string().exactOptional(),
      q: z.string().exactOptional(),
      sort: z.string().exactOptional(),
    }),
  )
  .output(PromotionsPagedCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPromotionPromotionIdGetListingSet = os
  .route({
    method: 'GET',
    path: '/promotion/{promotion_id}/get_listing_set',
    tags: ['promotion'],
    description:
      'This method returns the set of listings associated with the <b>promotion_id</b> specified in the path parameter. Call <a href="/api-docs/sell/marketing/resources/promotion/methods/getPromotions">getPromotions</a> to retrieve the IDs of a seller\'s promotions.  <p>The listing details are returned in a paginated set and you can control and results returned using the following query parameters: <b>limit</b>, <b>offset</b>, <b>q</b>, <b>sort</b>, and <b>status</b>.</p>  <ul><li><b>Maximum associated listings returned:</b> 200</li>  <li><b>Default number of listings returned:</b> 200</li></ul>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      promotion_id: z.string(),
      limit: z.string().exactOptional(),
      offset: z.string().exactOptional(),
      q: z.string().exactOptional(),
      sort: z.string().exactOptional(),
      status: z.string().exactOptional(),
    }),
  )
  .output(ItemsPagedCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPromotionPromotionIdPause = os
  .route({
    method: 'POST',
    path: '/promotion/{promotion_id}/pause',
    tags: ['promotion'],
    description:
      'This method pauses a currently-active (RUNNING) threshold promotion and changes the state of the promotion from <code>RUNNING</code> to <code>PAUSED</code>. Pausing a promotion makes the promotion temporarily unavailable to buyers and any currently-incomplete transactions will not receive the promotional offer until the promotion is resumed. Also, promotion teasers are not displayed when a promotion is paused.  <br><br>Pass the ID of the promotion you want to pause using the <b>promotion_id</b> path parameter. Call <a href="/api-docs/sell/marketing/resources/promotion/methods/getPromotions">getPromotions</a> to retrieve the IDs of the seller\'s promotions. <br><br><b>Note:</b> You can only pause threshold promotions (you cannot pause markdown promotions).',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ promotion_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPromotionPromotionIdResume = os
  .route({
    method: 'POST',
    path: '/promotion/{promotion_id}/resume',
    tags: ['promotion'],
    description:
      'This method restarts a threshold promotion that was previously paused and changes the state of the promotion from <code>PAUSED</code> to <code>RUNNING</code>. Only promotions that have been previously paused can be resumed. Resuming a promotion reinstates the promotional teasers and any transactions that were in motion before the promotion was paused will again be eligible for the promotion.  <br><br>Pass the ID of the promotion you want to resume using the <b>promotion_id</b> path parameter. Call <a href="/api-docs/sell/marketing/resources/promotion/methods/getPromotions">getPromotions</a> to retrieve the IDs of the seller\'s promotions.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ promotion_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
