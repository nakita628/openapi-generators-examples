import { os } from '@orpc/server'
import { DescribeUserProfileRequestSchema, DescribeUserProfileResponseSchema } from '../components'

export const postXAmzTargetSageMakerDescribeUserProfile = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DescribeUserProfile',
    description:
      'Describes a user profile. For more information, see <code>CreateUserProfile</code>.',
    successDescription: 'Success',
  })
  .input(DescribeUserProfileRequestSchema)
  .output(DescribeUserProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
