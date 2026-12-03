import { os } from '@orpc/server'
import { DescribeObservationRequestSchema, DescribeObservationResponseSchema } from '../components'

export const postXAmzTargetEC2WindowsBarleyServiceDescribeObservation = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=EC2WindowsBarleyService.DescribeObservation',
    description: 'Describes an anomaly or error with the application.',
    successDescription: 'Success',
  })
  .input(DescribeObservationRequestSchema)
  .output(DescribeObservationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
