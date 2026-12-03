import { os } from '@orpc/server'
import { HealthMaintenanceStartedEventSchema } from '../components'

export const postHealthMaintenanceStarted = os
  .route({
    method: 'POST',
    path: '/healthMaintenanceStarted',
    tags: ['Health'],
    summary: 'Maintenance started',
    description:
      "Fires when a previously scheduled maintenance window begins; the affected service's or operation's effective status is recomputed and reports `under_maintenance`, unless an organic outage is already in progress, which continues to take priority. Subscribe to react in real time when a dependency enters maintenance.",
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(HealthMaintenanceStartedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
