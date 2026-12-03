import { os } from '@orpc/server'
import { type } from 'arktype'
import { SummaryReportResponseSchema } from '../components'

export const getPromotionSummaryReport = os
  .route({
    method: 'GET',
    path: '/promotion_summary_report',
    tags: ['promotion_summary_report'],
    description:
      'This method generates a report that summarizes the seller\'s promotions for the specified eBay marketplace. The report returns information on <code>RUNNING</code>, <code>PAUSED</code>, and <code>ENDED</code> promotions (deleted reports are not returned) and summarizes the seller\'s campaign performance for all promotions on a given site.  <br><br>For information about summary reports, see <a href="/api-docs/sell/static/marketing/pm-summary-report.html">Reading the item promotion Summary report</a>.',
    successDescription: 'Success',
  })
  .input(type({ marketplace_id: type('string') }))
  .output(SummaryReportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
