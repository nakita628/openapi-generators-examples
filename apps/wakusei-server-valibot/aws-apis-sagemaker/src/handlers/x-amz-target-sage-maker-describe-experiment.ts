import { os } from '@orpc/server'
import { DescribeExperimentRequestSchema, DescribeExperimentResponseSchema } from '../components'

export const postXAmzTargetSageMakerDescribeExperiment = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DescribeExperiment',
    description: "Provides a list of an experiment's properties.",
    successDescription: 'Success',
  })
  .input(DescribeExperimentRequestSchema)
  .output(DescribeExperimentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
