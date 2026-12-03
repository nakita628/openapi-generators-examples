import { os } from '@orpc/server'
import { DescribeCrossAccountAccessRoleResponseSchema } from '../components'

export const postXAmzTargetInspectorServiceDescribeCrossAccountAccessRole = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=InspectorService.DescribeCrossAccountAccessRole',
    description: 'Describes the IAM role that enables Amazon Inspector to access your AWS account.',
    successDescription: 'Success',
  })
  .output(DescribeCrossAccountAccessRoleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
