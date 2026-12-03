import { os } from '@orpc/server'
import { RecordPurchaseFailedEventSchema } from '../components'

export const postRecordPurchaseFailed = os
  .route({
    method: 'POST',
    path: '/record_purchase_failed',
    summary: 'Triggered when an omnichannel record purchase is failed',
    description:
      'Triggered when the record a purchase API fails to create an omnichannel subscription.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(RecordPurchaseFailedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
