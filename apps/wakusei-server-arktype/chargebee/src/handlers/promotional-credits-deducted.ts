import { os } from '@orpc/server'
import { PromotionalCreditsDeductedEventSchema } from '../components'

export const postPromotionalCreditsDeducted = os
  .route({
    method: 'POST',
    path: '/promotional_credits_deducted',
    summary: 'Triggered when promotional credit is deducted.',
    description: 'Triggered when promotional credit is deducted.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(PromotionalCreditsDeductedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
