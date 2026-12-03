import { os } from '@orpc/server'
import { DescribeDeviceFleetRequestSchema, DescribeDeviceFleetResponseSchema } from '../components'

export const postXAmzTargetSageMakerDescribeDeviceFleet = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DescribeDeviceFleet',
    description: 'A description of the fleet the device belongs to.',
    successDescription: 'Success',
  })
  .input(DescribeDeviceFleetRequestSchema)
  .output(DescribeDeviceFleetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
