import { os } from '@orpc/server'
import { UnbilledChargesVoidedEventSchema } from '../components'

export const postUnbilledChargesVoided = os
  .route({
    method: 'POST',
    path: '/unbilled_charges_voided',
    summary: 'Triggered when unbilled charges are voided',
    description: 'Triggered when unbilled charges are voided\n',
    successDescription: 'Webhook received successfully',
  })
  .input(UnbilledChargesVoidedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
