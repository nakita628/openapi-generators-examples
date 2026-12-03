import { os } from '@orpc/server'
import {
  ModifyReplicationSubnetGroupMessageSchema,
  ModifyReplicationSubnetGroupResponseSchema,
} from '../components'

export const postXAmzTargetAmazonDMSv20160101ModifyReplicationSubnetGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationSubnetGroup',
    description: 'Modifies the settings for the specified replication subnet group.',
    successDescription: 'Success',
  })
  .input(ModifyReplicationSubnetGroupMessageSchema)
  .output(ModifyReplicationSubnetGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
