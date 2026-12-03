import { os } from '@orpc/server'
import * as v from 'valibot'
import { DisputeSummaryResponseSchema } from '../components'

export const getPaymentDisputeSummary = os
  .route({
    method: 'GET',
    path: '/payment_dispute_summary',
    tags: ['payment_dispute'],
    summary: 'Search Payment Dispute by Filters',
    description:
      'This method is used retrieve one or more payment disputes filed against the seller. These payment disputes can be open or recently closed. The following filter types are available in the request payload to control the payment disputes that are returned:<ul><li>Dispute filed against a specific order (<b>order_id</b> parameter is used)</li><li>Dispute(s) filed by a specific buyer (<b>buyer_username</b> parameter is used)</li><li>Dispute(s) filed within a specific date range (<b>open_date_from</b> and/or <b>open_date_to</b> parameters are used)</li><li>Disputes in a specific state (<b>payment_dispute_status</b> parameter is used)</li></ul>More than one of these filter types can be used together. See the request payload request fields for more information about how each filter is used.<br><br>If none of the filters are used, all open and recently closed payment disputes are returned.<br><br>Pagination is also available. See the <b>limit</b> and <b>offset</b> fields for more information on how pagination is used for this method.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      order_id: v.optional(v.string()),
      buyer_username: v.optional(v.string()),
      open_date_from: v.optional(v.string()),
      open_date_to: v.optional(v.string()),
      payment_dispute_status: v.optional(v.string()),
      limit: v.optional(v.string()),
      offset: v.optional(v.string()),
    }),
  )
  .output(DisputeSummaryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
