import { os } from '@orpc/server'
import {
  StartICD10CMInferenceJobRequestSchema,
  StartICD10CMInferenceJobResponseSchema,
} from '../components'

export const postXAmzTargetComprehendMedical20181030StartICD10CMInferenceJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ComprehendMedical_20181030.StartICD10CMInferenceJob',
    description:
      'Starts an asynchronous job to detect medical conditions and link them to the ICD-10-CM ontology. Use the <code>DescribeICD10CMInferenceJob</code> operation to track the status of a job.',
    successDescription: 'Success',
  })
  .input(StartICD10CMInferenceJobRequestSchema)
  .output(StartICD10CMInferenceJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
