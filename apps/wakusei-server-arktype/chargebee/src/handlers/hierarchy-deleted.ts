import { os } from '@orpc/server'
import { HierarchyDeletedEventSchema } from '../components'

export const postHierarchyDeleted = os
  .route({
    method: 'POST',
    path: '/hierarchy_deleted',
    summary: 'Triggered when a hierarchy is deleted.',
    description: 'Triggered when a hierarchy is deleted.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(HierarchyDeletedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
