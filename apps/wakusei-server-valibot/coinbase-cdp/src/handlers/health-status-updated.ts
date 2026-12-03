import { os } from '@orpc/server'
import { HealthStatusUpdatedEventSchema } from '../components'

export const postHealthStatusUpdated = os
  .route({
    method: 'POST',
    path: '/healthStatusUpdated',
    tags: ['Health'],
    summary: 'Service health updated',
    description:
      'Fires whenever the operational status of a CDP service or operation changes — an outage begins, its severity changes, or it recovers to `operational`. Subscribe to react to CDP disruptions in real time.',
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(HealthStatusUpdatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
