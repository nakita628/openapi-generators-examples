import { os } from '@orpc/server'
import {
  IncreaseReplicationFactorRequestSchema,
  IncreaseReplicationFactorResponseSchema,
} from '../components'

export const postXAmzTargetAmazonDAXV3IncreaseReplicationFactor = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDAXV3.IncreaseReplicationFactor',
    description: 'Adds one or more nodes to a DAX cluster.',
    successDescription: 'Success',
  })
  .input(IncreaseReplicationFactorRequestSchema)
  .output(IncreaseReplicationFactorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
