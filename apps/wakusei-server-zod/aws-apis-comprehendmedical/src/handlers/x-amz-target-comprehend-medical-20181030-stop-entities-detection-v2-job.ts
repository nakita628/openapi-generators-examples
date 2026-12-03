import { os } from '@orpc/server'
import {
  StopEntitiesDetectionV2JobRequestSchema,
  StopEntitiesDetectionV2JobResponseSchema,
} from '../components'

export const postXAmzTargetComprehendMedical20181030StopEntitiesDetectionV2Job = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ComprehendMedical_20181030.StopEntitiesDetectionV2Job',
    description: 'Stops a medical entities detection job in progress.',
    successDescription: 'Success',
  })
  .input(StopEntitiesDetectionV2JobRequestSchema)
  .output(StopEntitiesDetectionV2JobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
