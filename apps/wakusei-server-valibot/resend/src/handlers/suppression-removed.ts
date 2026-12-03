import { os } from '@orpc/server'
import { SuppressionRemovedEventSchema } from '../components'

export const postSuppressionRemoved = os
  .route({
    method: 'POST',
    path: '/suppression.removed',
    tags: ['Webhook Events'],
    summary: 'Suppression removed',
    description: 'Occurs whenever an email address was removed from the suppression list.',
    successStatus: 201,
  })
  .input(SuppressionRemovedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
