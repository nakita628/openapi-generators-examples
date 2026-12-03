import { os } from '@orpc/server'
import { SuppressionAddedEventSchema } from '../components'

export const postSuppressionAdded = os
  .route({
    method: 'POST',
    path: '/suppression.added',
    tags: ['Webhook Events'],
    summary: 'Suppression added',
    description: 'Occurs whenever an email address was added to the suppression list.',
    successStatus: 201,
  })
  .input(SuppressionAddedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
