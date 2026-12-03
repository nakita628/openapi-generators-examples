import { os } from '@orpc/server'
import { DescribeLocationSmbRequestSchema, DescribeLocationSmbResponseSchema } from '../components'

export const postXAmzTargetFmrsServiceDescribeLocationSmb = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=FmrsService.DescribeLocationSmb',
    description: 'Returns metadata, such as the path and user information about an SMB location.',
    successDescription: 'Success',
  })
  .input(DescribeLocationSmbRequestSchema)
  .output(DescribeLocationSmbResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
