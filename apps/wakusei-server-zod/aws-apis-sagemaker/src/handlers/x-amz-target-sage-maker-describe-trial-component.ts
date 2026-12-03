import { os } from '@orpc/server'
import {
  DescribeTrialComponentRequestSchema,
  DescribeTrialComponentResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerDescribeTrialComponent = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DescribeTrialComponent',
    description: "Provides a list of a trials component's properties.",
    successDescription: 'Success',
  })
  .input(DescribeTrialComponentRequestSchema)
  .output(DescribeTrialComponentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
