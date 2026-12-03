import { os } from '@orpc/server'
import { PromotionalCreditsAddedEventSchema } from '../components'

export const postPromotionalCreditsAdded = os
  .route({
    method: 'POST',
    path: '/promotional_credits_added',
    summary: 'Triggered when promotional credit is added.',
    description: 'Triggered when promotional credit is added.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(PromotionalCreditsAddedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
