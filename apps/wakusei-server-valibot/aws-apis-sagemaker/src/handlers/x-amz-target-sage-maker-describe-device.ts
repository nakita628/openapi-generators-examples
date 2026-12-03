import { os } from '@orpc/server'
import { DescribeDeviceRequestSchema, DescribeDeviceResponseSchema } from '../components'

export const postXAmzTargetSageMakerDescribeDevice = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DescribeDevice',
    description: 'Describes the device.',
    successDescription: 'Success',
  })
  .input(DescribeDeviceRequestSchema)
  .output(DescribeDeviceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
