import { os } from '@orpc/server'
import {
  CreateParameterGroupRequestSchema,
  CreateParameterGroupResponseSchema,
} from '../components'

export const postXAmzTargetAmazonDAXV3CreateParameterGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDAXV3.CreateParameterGroup',
    description:
      'Creates a new parameter group. A parameter group is a collection of parameters that you apply to all of the nodes in a DAX cluster.',
    successDescription: 'Success',
  })
  .input(CreateParameterGroupRequestSchema)
  .output(CreateParameterGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
