import { os } from '@orpc/server'
import { DescribeUserProfileRequestSchema, DescribeUserProfileResultSchema } from '../components'

export const postXAmzTargetCodeStar20170419DescribeUserProfile = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeStar_20170419.DescribeUserProfile',
    description: 'Describes a user in AWS CodeStar and the user attributes across all projects.',
    successDescription: 'Success',
  })
  .input(DescribeUserProfileRequestSchema)
  .output(DescribeUserProfileResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
