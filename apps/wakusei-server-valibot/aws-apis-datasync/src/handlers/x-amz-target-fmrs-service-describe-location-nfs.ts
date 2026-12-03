import { os } from '@orpc/server'
import { DescribeLocationNfsRequestSchema, DescribeLocationNfsResponseSchema } from '../components'

export const postXAmzTargetFmrsServiceDescribeLocationNfs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=FmrsService.DescribeLocationNfs',
    description: 'Returns metadata, such as the path information, about an NFS location.',
    successDescription: 'Success',
  })
  .input(DescribeLocationNfsRequestSchema)
  .output(DescribeLocationNfsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
