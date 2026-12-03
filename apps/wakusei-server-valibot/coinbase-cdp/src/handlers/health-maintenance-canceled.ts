import { os } from '@orpc/server'
import { HealthMaintenanceCanceledEventSchema } from '../components'

export const postHealthMaintenanceCanceled = os
  .route({
    method: 'POST',
    path: '/healthMaintenanceCanceled',
    tags: ['Health'],
    summary: 'Maintenance canceled',
    description:
      'Fires when a previously scheduled maintenance window is canceled before it starts.',
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(HealthMaintenanceCanceledEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
