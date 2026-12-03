import { os } from '@orpc/server'
import {
  StartEntitiesDetectionV2JobRequestSchema,
  StartEntitiesDetectionV2JobResponseSchema,
} from '../components'

export const postXAmzTargetComprehendMedical20181030StartEntitiesDetectionV2Job = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ComprehendMedical_20181030.StartEntitiesDetectionV2Job',
    description:
      'Starts an asynchronous medical entity detection job for a collection of documents. Use the <code>DescribeEntitiesDetectionV2Job</code> operation to track the status of a job.',
    successDescription: 'Success',
  })
  .input(StartEntitiesDetectionV2JobRequestSchema)
  .output(StartEntitiesDetectionV2JobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
