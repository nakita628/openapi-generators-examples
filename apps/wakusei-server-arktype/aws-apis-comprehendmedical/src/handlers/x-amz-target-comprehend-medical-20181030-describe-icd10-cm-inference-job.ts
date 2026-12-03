import { os } from '@orpc/server'
import {
  DescribeICD10CMInferenceJobRequestSchema,
  DescribeICD10CMInferenceJobResponseSchema,
} from '../components'

export const postXAmzTargetComprehendMedical20181030DescribeICD10CMInferenceJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ComprehendMedical_20181030.DescribeICD10CMInferenceJob',
    description:
      'Gets the properties associated with an InferICD10CM job. Use this operation to get the status of an inference job.',
    successDescription: 'Success',
  })
  .input(DescribeICD10CMInferenceJobRequestSchema)
  .output(DescribeICD10CMInferenceJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
