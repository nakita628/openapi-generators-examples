import { os } from '@orpc/server'
import {
  DeleteReplicationSubnetGroupMessageSchema,
  DeleteReplicationSubnetGroupResponseSchema,
} from '../components'

export const postXAmzTargetAmazonDMSv20160101DeleteReplicationSubnetGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationSubnetGroup',
    description: 'Deletes a subnet group.',
    successDescription: 'Success',
  })
  .input(DeleteReplicationSubnetGroupMessageSchema)
  .output(DeleteReplicationSubnetGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
