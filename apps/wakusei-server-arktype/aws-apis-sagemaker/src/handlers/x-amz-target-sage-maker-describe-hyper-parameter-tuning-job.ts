import { os } from '@orpc/server'
import {
  DescribeHyperParameterTuningJobRequestSchema,
  DescribeHyperParameterTuningJobResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerDescribeHyperParameterTuningJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DescribeHyperParameterTuningJob',
    description: 'Gets a description of a hyperparameter tuning job.',
    successDescription: 'Success',
  })
  .input(DescribeHyperParameterTuningJobRequestSchema)
  .output(DescribeHyperParameterTuningJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
