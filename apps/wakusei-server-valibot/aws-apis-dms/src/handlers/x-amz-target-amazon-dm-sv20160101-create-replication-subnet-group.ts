import { os } from '@orpc/server'
import {
  CreateReplicationSubnetGroupMessageSchema,
  CreateReplicationSubnetGroupResponseSchema,
} from '../components'

export const postXAmzTargetAmazonDMSv20160101CreateReplicationSubnetGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.CreateReplicationSubnetGroup',
    description:
      '<p>Creates a replication subnet group given a list of the subnet IDs in a VPC.</p> <p>The VPC needs to have at least one subnet in at least two availability zones in the Amazon Web Services Region, otherwise the service will throw a <code>ReplicationSubnetGroupDoesNotCoverEnoughAZs</code> exception.</p>',
    successDescription: 'Success',
  })
  .input(CreateReplicationSubnetGroupMessageSchema)
  .output(CreateReplicationSubnetGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
