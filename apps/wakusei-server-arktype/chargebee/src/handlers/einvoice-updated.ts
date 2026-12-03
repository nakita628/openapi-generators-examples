import { os } from '@orpc/server'
import { EinvoiceUpdatedEventSchema } from '../components'

export const postEinvoiceUpdated = os
  .route({
    method: 'POST',
    path: '/einvoice_updated',
    summary:
      'Triggered when an e-invoice is updated (for example when its status or provider responses change).',
    description:
      'Triggered when an e-invoice is updated (for example when its status or provider responses change).\n',
    successDescription: 'Webhook received successfully',
  })
  .input(EinvoiceUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
