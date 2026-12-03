import { os } from '@orpc/server'
import { DescribeResourceRequestSchema, DescribeResourceResponseSchema } from '../components'

export const postXAmzTargetWorkMailServiceDescribeResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.DescribeResource',
    description: 'Returns the data available for the resource.',
    successDescription: 'Success',
  })
  .input(DescribeResourceRequestSchema)
  .output(DescribeResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
