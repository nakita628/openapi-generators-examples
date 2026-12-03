import { os } from '@orpc/server'
import {
  DescribeEntitiesDetectionV2JobRequestSchema,
  DescribeEntitiesDetectionV2JobResponseSchema,
} from '../components'

export const postXAmzTargetComprehendMedical20181030DescribeEntitiesDetectionV2Job = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ComprehendMedical_20181030.DescribeEntitiesDetectionV2Job',
    description:
      'Gets the properties associated with a medical entities detection job. Use this operation to get the status of a detection job.',
    successDescription: 'Success',
  })
  .input(DescribeEntitiesDetectionV2JobRequestSchema)
  .output(DescribeEntitiesDetectionV2JobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
