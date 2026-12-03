import { os } from '@orpc/server'
import { HealthMaintenanceScheduledEventSchema } from '../components'

export const postHealthMaintenanceScheduled = os
  .route({
    method: 'POST',
    path: '/healthMaintenanceScheduled',
    tags: ['Health'],
    summary: 'Maintenance scheduled',
    description:
      'Fires when a maintenance window is scheduled for a CDP service or operation, ahead of it starting. Subscribe for advance notice to plan around planned downtime.',
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(HealthMaintenanceScheduledEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
