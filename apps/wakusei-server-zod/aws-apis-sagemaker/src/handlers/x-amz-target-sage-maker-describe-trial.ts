import { os } from '@orpc/server'
import { DescribeTrialRequestSchema, DescribeTrialResponseSchema } from '../components'

export const postXAmzTargetSageMakerDescribeTrial = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DescribeTrial',
    description: "Provides a list of a trial's properties.",
    successDescription: 'Success',
  })
  .input(DescribeTrialRequestSchema)
  .output(DescribeTrialResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
