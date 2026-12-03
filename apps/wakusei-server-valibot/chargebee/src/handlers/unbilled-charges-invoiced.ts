import { os } from '@orpc/server'
import { UnbilledChargesInvoicedEventSchema } from '../components'

export const postUnbilledChargesInvoiced = os
  .route({
    method: 'POST',
    path: '/unbilled_charges_invoiced',
    summary: 'Triggered when unbilled charges are invoiced',
    description: 'Triggered when unbilled charges are invoiced\n',
    successDescription: 'Webhook received successfully',
  })
  .input(UnbilledChargesInvoicedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
