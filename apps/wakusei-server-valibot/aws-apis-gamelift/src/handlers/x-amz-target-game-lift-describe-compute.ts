import { os } from '@orpc/server'
import { DescribeComputeInputSchema, DescribeComputeOutputSchema } from '../components'

export const postXAmzTargetGameLiftDescribeCompute = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GameLift.DescribeCompute',
    description:
      'Retrieves properties for a compute resource. To request a compute resource specify the fleet ID and compute name. If successful, Amazon GameLift returns an object containing the build properties.',
    successDescription: 'Success',
  })
  .input(DescribeComputeInputSchema)
  .output(DescribeComputeOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
