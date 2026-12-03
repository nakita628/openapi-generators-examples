import { os } from '@orpc/server'
import { UpdateSubnetGroupRequestSchema, UpdateSubnetGroupResponseSchema } from '../components'

export const postXAmzTargetAmazonDAXV3UpdateSubnetGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDAXV3.UpdateSubnetGroup',
    description: 'Modifies an existing subnet group.',
    successDescription: 'Success',
  })
  .input(UpdateSubnetGroupRequestSchema)
  .output(UpdateSubnetGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
