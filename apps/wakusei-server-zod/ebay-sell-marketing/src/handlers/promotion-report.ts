import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      limit: z.string().exactOptional(),
      marketplace_id: z.string(),
      offset: z.string().exactOptional(),
      promotion_status: z.string().exactOptional(),
      promotion_type: z.string().exactOptional(),
      q: z.string().exactOptional(),
    }),
  )
  .output(PromotionsReportPagedCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
