import { os } from '@orpc/server'
import {
  DeleteReplicationInstanceMessageSchema,
  DeleteReplicationInstanceResponseSchema,
} from '../components'

export const postXAmzTargetAmazonDMSv20160101DeleteReplicationInstance = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationInstance',
    description:
      '<p>Deletes the specified replication instance.</p> <note> <p>You must delete any migration tasks that are associated with the replication instance before you can delete it.</p> </note> <p/>',
    successDescription: 'Success',
  })
  .input(DeleteReplicationInstanceMessageSchema)
  .output(DeleteReplicationInstanceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
