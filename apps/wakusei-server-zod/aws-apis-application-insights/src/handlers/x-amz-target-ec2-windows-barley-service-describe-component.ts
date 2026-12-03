import { os } from '@orpc/server'
import { DescribeComponentRequestSchema, DescribeComponentResponseSchema } from '../components'

export const postXAmzTargetEC2WindowsBarleyServiceDescribeComponent = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=EC2WindowsBarleyService.DescribeComponent',
    description:
      'Describes a component and lists the resources that are grouped together in a component.',
    successDescription: 'Success',
  })
  .input(DescribeComponentRequestSchema)
  .output(DescribeComponentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
