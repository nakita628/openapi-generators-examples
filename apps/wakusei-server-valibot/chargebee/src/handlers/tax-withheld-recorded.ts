import { os } from '@orpc/server'
import { TaxWithheldRecordedEventSchema } from '../components'

export const postTaxWithheldRecorded = os
  .route({
    method: 'POST',
    path: '/tax_withheld_recorded',
    summary: 'Triggered when a tax withheld is recorded for an invoice.',
    description: 'Triggered when a tax withheld is recorded for an invoice.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(TaxWithheldRecordedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
