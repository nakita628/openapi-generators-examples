import { os } from '@orpc/server'
import { DescribeApplicationRequestSchema, DescribeApplicationResponseSchema } from '../components'

export const postXAmzTargetEC2WindowsBarleyServiceDescribeApplication = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=EC2WindowsBarleyService.DescribeApplication',
    description: 'Describes the application.',
    successDescription: 'Success',
  })
  .input(DescribeApplicationRequestSchema)
  .output(DescribeApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
