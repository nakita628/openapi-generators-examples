import { os } from '@orpc/server'
import { TaxWithheldRefundedEventSchema } from '../components'

export const postTaxWithheldRefunded = os
  .route({
    method: 'POST',
    path: '/tax_withheld_refunded',
    summary: 'Triggered when a tax withheld is refunded.',
    description: 'Triggered when a tax withheld is refunded.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(TaxWithheldRefundedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
