import { os } from '@orpc/server'
import { type } from 'arktype'

export const getApiDownloadBillingInvoicesInvoiceId = os
  .route({
    method: 'GET',
    path: '/api/download/billing/invoices/{invoiceId}',
    tags: ['Billing'],
    summary: 'Download an invoice file',
    description:
      "Download a [billed](https://support.zoom.us/hc/en-us/articles/201363263-About-Billing) invoice file of a Zoom account in PDF format. To download a regular account's invoice or a  master account's invoice, provide `me` as the value of `accountId` path parameter. To download a sub account's invoice, provide the account ID of the sub account in the `accountId` path parameter. \n\n\n**Prerequisites:**\n* Account must be enrolled in Pro or a higher plan.<br>\n\n**Scope**:`billing:master`<br>\n**Rate Limit:** You can make **one** request to this API every **thirty** minutes until the daily limit is reached. This API has a daily limit of **100** requests per **account**.",
    successDescription: '**HTTP Status Code:** `200`<br>\nAccount billing invoice PDF returned.',
  })
  .input(type({ invoiceId: type('string') }))
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
