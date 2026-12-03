import { os } from '@orpc/server'
import { TaxWithheldDeletedEventSchema } from '../components'

export const postTaxWithheldDeleted = os
  .route({
    method: 'POST',
    path: '/tax_withheld_deleted',
    summary: 'Triggered when a tax withheld is deleted.',
    description: 'Triggered when a tax withheld is deleted.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(TaxWithheldDeletedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
