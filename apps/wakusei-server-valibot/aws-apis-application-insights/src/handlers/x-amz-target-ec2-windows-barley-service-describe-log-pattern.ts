import { os } from '@orpc/server'
import { DescribeLogPatternRequestSchema, DescribeLogPatternResponseSchema } from '../components'

export const postXAmzTargetEC2WindowsBarleyServiceDescribeLogPattern = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=EC2WindowsBarleyService.DescribeLogPattern',
    description: 'Describe a specific log pattern from a <code>LogPatternSet</code>.',
    successDescription: 'Success',
  })
  .input(DescribeLogPatternRequestSchema)
  .output(DescribeLogPatternResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
