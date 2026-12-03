import { os } from '@orpc/server'
import {
  DescribeRxNormInferenceJobRequestSchema,
  DescribeRxNormInferenceJobResponseSchema,
} from '../components'

export const postXAmzTargetComprehendMedical20181030DescribeRxNormInferenceJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ComprehendMedical_20181030.DescribeRxNormInferenceJob',
    description:
      'Gets the properties associated with an InferRxNorm job. Use this operation to get the status of an inference job.',
    successDescription: 'Success',
  })
  .input(DescribeRxNormInferenceJobRequestSchema)
  .output(DescribeRxNormInferenceJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
