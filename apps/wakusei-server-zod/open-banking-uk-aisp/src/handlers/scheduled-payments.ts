import { os } from '@orpc/server'
import { OBReadScheduledPayment3Schema } from '../components'

export const getScheduledPayments = os
  .route({
    method: 'GET',
    path: '/scheduled-payments',
    tags: ['Scheduled Payments'],
    summary: 'Get Scheduled Payments',
    description:
      'Enables an AISP to retrieve Scheduled Payment information for account(s) that the PSU has consented to.',
    successDescription: 'Scheduled Payments Read',
  })
  .output(OBReadScheduledPayment3Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
