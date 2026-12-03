import { os } from '@orpc/server'
import { ConsumerReportPDFGetRequestSchema } from '../components'

export const postConsumerReportPdfGet = os
  .route({
    method: 'POST',
    path: '/consumer_report/pdf/get',
    tags: ['plaid'],
    summary: 'Retrieve PDF Reports',
    description:
      'Retrieves all existing CRB Bank Income and Base reports for the consumer in PDF format.\n\nResponse is PDF binary data. The `request_id` is returned in the `Plaid-Request-ID` header.',
  })
  .input(ConsumerReportPDFGetRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
