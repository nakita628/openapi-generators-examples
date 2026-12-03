import { os } from '@orpc/server'
import { UnbilledChargesCreatedEventSchema } from '../components'

export const postUnbilledChargesCreated = os
  .route({
    method: 'POST',
    path: '/unbilled_charges_created',
    summary: 'Triggered when unbilled charges are created',
    description: 'Triggered when unbilled charges are created\n',
    successDescription: 'Webhook received successfully',
  })
  .input(UnbilledChargesCreatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
