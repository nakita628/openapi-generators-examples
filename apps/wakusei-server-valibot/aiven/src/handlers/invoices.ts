import { os } from '@orpc/server'
import * as v from 'valibot'
import { InvoiceGetResponseSchema } from '../components'

export const getInvoicesInvoiceNumber = os
  .route({
    method: 'GET',
    path: '/invoices/{invoice_number}',
    tags: ['Billing'],
    summary: 'Get a single invoice',
    description:
      '<p>The API endpoint /v1/invoices/{invoice_number} is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/invoice/{invoice_number} instead. It will be removed on 2026-09-22.</p>',
    deprecated: true,
    successDescription: 'Response',
  })
  .input(v.object({ invoice_number: v.string() }))
  .output(InvoiceGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
