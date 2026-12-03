import { os } from '@orpc/server'
import {
  BulkUpdateNegativeKeywordRequestSchema,
  BulkUpdateNegativeKeywordResponseSchema,
} from '../components'

export const postBulkUpdateNegativeKeyword = os
  .route({
    method: 'POST',
    path: '/bulk_update_negative_keyword',
    tags: ['negative_keyword'],
    description:
      '<span class="tablenote"><b>Note:</b> This method is only available for select partners who have been approved for the eBay Promoted Listings Advanced (PLA) program. For information about how to request access to this program, refer to <a href="/api-docs/sell/static/marketing/pl-verify-eligibility.html#access-requests " target="_blank "> Promoted Listings Advanced Access Requests</a> in the Promoted Listings Playbook. To determine if a seller qualifies for PLA, use the <a href="/api-docs/sell/account/resources/advertising_eligibility/methods/getAdvertisingEligibility " target="_blank ">getAdvertisingEligibility</a> method in Account API.</span><br />This method updates the statuses of existing negative keywords, in bulk.<br /><br />Specify the <b>negativeKeywordId</b> and <b>negativeKeywordStatus</b> in the request body.',
    successDescription: 'Success',
  })
  .input(BulkUpdateNegativeKeywordRequestSchema)
  .output(BulkUpdateNegativeKeywordResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
