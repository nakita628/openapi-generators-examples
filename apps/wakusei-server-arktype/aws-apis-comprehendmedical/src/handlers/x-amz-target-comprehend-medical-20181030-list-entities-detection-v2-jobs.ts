import { os } from '@orpc/server'
import {
  ListEntitiesDetectionV2JobsRequestSchema,
  ListEntitiesDetectionV2JobsResponseSchema,
} from '../components'

export const postXAmzTargetComprehendMedical20181030ListEntitiesDetectionV2Jobs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ComprehendMedical_20181030.ListEntitiesDetectionV2Jobs',
    description: 'Gets a list of medical entity detection jobs that you have submitted.',
    successDescription: 'Success',
  })
  .input(ListEntitiesDetectionV2JobsRequestSchema)
  .output(ListEntitiesDetectionV2JobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
