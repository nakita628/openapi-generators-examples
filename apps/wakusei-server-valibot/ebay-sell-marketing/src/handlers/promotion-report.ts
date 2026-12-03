import { os } from '@orpc/server'
import * as v from 'valibot'
import { PromotionsReportPagedCollectionSchema } from '../components'

export const getPromotionReport = os
  .route({
    method: 'GET',
    path: '/promotion_report',
    tags: ['promotion_report'],
    description:
      "This method generates a report that lists the seller's running, paused, and ended promotions for the specified eBay marketplace. The result set can be filtered by the promotion status and the number of results to return. You can also supply <i>keywords</i> to limit the report to promotions that contain the specified keywords. <br><br>Specify the eBay marketplace for which you want the report run using the <b>marketplace_id</b> query parameter. Supply additional query parameters to control the report as needed.",
    successDescription: 'Success',
  })
  .input(
    v.object({
      limit: v.optional(v.string()),
      marketplace_id: v.string(),
      offset: v.optional(v.string()),
      promotion_status: v.optional(v.string()),
      promotion_type: v.optional(v.string()),
      q: v.optional(v.string()),
    }),
  )
  .output(PromotionsReportPagedCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
