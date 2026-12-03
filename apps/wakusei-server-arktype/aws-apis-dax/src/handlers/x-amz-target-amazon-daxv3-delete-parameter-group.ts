import { os } from '@orpc/server'
import {
  DeleteParameterGroupRequestSchema,
  DeleteParameterGroupResponseSchema,
} from '../components'

export const postXAmzTargetAmazonDAXV3DeleteParameterGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDAXV3.DeleteParameterGroup',
    description:
      'Deletes the specified parameter group. You cannot delete a parameter group if it is associated with any DAX clusters.',
    successDescription: 'Success',
  })
  .input(DeleteParameterGroupRequestSchema)
  .output(DeleteParameterGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
