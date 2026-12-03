import { os } from '@orpc/server'
import {
  DecreaseReplicationFactorRequestSchema,
  DecreaseReplicationFactorResponseSchema,
} from '../components'

export const postXAmzTargetAmazonDAXV3DecreaseReplicationFactor = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDAXV3.DecreaseReplicationFactor',
    description:
      '<p>Removes one or more nodes from a DAX cluster.</p> <note> <p>You cannot use <code>DecreaseReplicationFactor</code> to remove the last node in a DAX cluster. If you need to do this, use <code>DeleteCluster</code> instead.</p> </note>',
    successDescription: 'Success',
  })
  .input(DecreaseReplicationFactorRequestSchema)
  .output(DecreaseReplicationFactorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
