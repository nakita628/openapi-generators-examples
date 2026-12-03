import { os } from '@orpc/server'
import {
  UpdateParameterGroupRequestSchema,
  UpdateParameterGroupResponseSchema,
} from '../components'

export const postXAmzTargetAmazonDAXV3UpdateParameterGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDAXV3.UpdateParameterGroup',
    description:
      'Modifies the parameters of a parameter group. You can modify up to 20 parameters in a single request by submitting a list parameter name and value pairs.',
    successDescription: 'Success',
  })
  .input(UpdateParameterGroupRequestSchema)
  .output(UpdateParameterGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
