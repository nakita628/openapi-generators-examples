import { os } from '@orpc/server'
import { OBReadScheduledPayment3Schema } from '../components'

export const getScheduledPayments = os
  .route({
    method: 'GET',
    path: '/scheduled-payments',
    tags: ['Scheduled Payments'],
    summary: 'Get Scheduled Payments',
    successDescription: 'Scheduled Payments Read',
  })
  .output(OBReadScheduledPayment3Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
