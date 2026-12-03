import { os } from '@orpc/server'
import { UnbilledChargesDeletedEventSchema } from '../components'

export const postUnbilledChargesDeleted = os
  .route({
    method: 'POST',
    path: '/unbilled_charges_deleted',
    summary: 'Triggered when unbilled charges are deleted',
    description: 'Triggered when unbilled charges are deleted\n',
    successDescription: 'Webhook received successfully',
  })
  .input(UnbilledChargesDeletedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
