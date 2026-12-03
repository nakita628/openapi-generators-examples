import { os } from '@orpc/server'
import { MrrUpdatedEventSchema } from '../components'

export const postMrrUpdated = os
  .route({
    method: 'POST',
    path: '/mrr_updated',
    summary: 'Triggered when either of MRR or CMRR is changed.',
    description: 'Triggered when either of MRR or CMRR is changed.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(MrrUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
