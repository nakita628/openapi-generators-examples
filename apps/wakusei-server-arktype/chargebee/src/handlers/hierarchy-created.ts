import { os } from '@orpc/server'
import { HierarchyCreatedEventSchema } from '../components'

export const postHierarchyCreated = os
  .route({
    method: 'POST',
    path: '/hierarchy_created',
    summary: 'Triggered when a hierarchy is created.',
    description: 'Triggered when a hierarchy is created.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(HierarchyCreatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
