import { os } from '@orpc/server'
import {
  StartRxNormInferenceJobRequestSchema,
  StartRxNormInferenceJobResponseSchema,
} from '../components'

export const postXAmzTargetComprehendMedical20181030StartRxNormInferenceJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ComprehendMedical_20181030.StartRxNormInferenceJob',
    description:
      'Starts an asynchronous job to detect medication entities and link them to the RxNorm ontology. Use the <code>DescribeRxNormInferenceJob</code> operation to track the status of a job.',
    successDescription: 'Success',
  })
  .input(StartRxNormInferenceJobRequestSchema)
  .output(StartRxNormInferenceJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
