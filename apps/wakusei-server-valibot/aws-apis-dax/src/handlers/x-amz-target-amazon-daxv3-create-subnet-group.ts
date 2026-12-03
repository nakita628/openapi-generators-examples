import { os } from '@orpc/server'
import { CreateSubnetGroupRequestSchema, CreateSubnetGroupResponseSchema } from '../components'

export const postXAmzTargetAmazonDAXV3CreateSubnetGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDAXV3.CreateSubnetGroup',
    description: 'Creates a new subnet group.',
    successDescription: 'Success',
  })
  .input(CreateSubnetGroupRequestSchema)
  .output(CreateSubnetGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
