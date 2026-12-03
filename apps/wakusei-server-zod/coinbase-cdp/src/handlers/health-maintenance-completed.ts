import { os } from '@orpc/server'
import { HealthMaintenanceCompletedEventSchema } from '../components'

export const postHealthMaintenanceCompleted = os
  .route({
    method: 'POST',
    path: '/healthMaintenanceCompleted',
    tags: ['Health'],
    summary: 'Maintenance completed',
    description:
      "Fires when a maintenance window ends normally; the affected service's or operation's effective status is recomputed and returns to `operational`, unless an organic outage remains in progress, which continues to take priority.",
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(HealthMaintenanceCompletedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
