import { os } from '@orpc/server'
import { EinvoiceCreatedEventSchema } from '../components'

export const postEinvoiceCreated = os
  .route({
    method: 'POST',
    path: '/einvoice_created',
    summary: 'Triggered when an e-invoice is created for an invoice or credit note.',
    description: 'Triggered when an e-invoice is created for an invoice or credit note.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(EinvoiceCreatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
