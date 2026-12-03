import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'limit?': type('string'),
      marketplace_id: type('string'),
      'offset?': type('string'),
      'promotion_status?': type('string'),
      'promotion_type?': type('string'),
      'q?': type('string'),
    }),
  )
  .output(PromotionsReportPagedCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
