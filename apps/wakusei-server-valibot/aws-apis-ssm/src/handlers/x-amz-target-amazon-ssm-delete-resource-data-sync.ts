import { os } from '@orpc/server'
import {
  DeleteResourceDataSyncRequestSchema,
  DeleteResourceDataSyncResultSchema,
} from '../components'

export const postXAmzTargetAmazonSSMDeleteResourceDataSync = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.DeleteResourceDataSync',
    description:
      "Deletes a resource data sync configuration. After the configuration is deleted, changes to data on managed nodes are no longer synced to or from the target. Deleting a sync configuration doesn't delete data.",
    successDescription: 'Success',
  })
  .input(DeleteResourceDataSyncRequestSchema)
  .output(DeleteResourceDataSyncResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
