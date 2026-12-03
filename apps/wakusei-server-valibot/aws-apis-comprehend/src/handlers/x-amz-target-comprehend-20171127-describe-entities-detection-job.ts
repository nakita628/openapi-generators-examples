import { os } from '@orpc/server'
import {
  DescribeEntitiesDetectionJobRequestSchema,
  DescribeEntitiesDetectionJobResponseSchema,
} from '../components'

export const postXAmzTargetComprehend20171127DescribeEntitiesDetectionJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.DescribeEntitiesDetectionJob',
    description:
      'Gets the properties associated with an entities detection job. Use this operation to get the status of a detection job.',
    successDescription: 'Success',
  })
  .input(DescribeEntitiesDetectionJobRequestSchema)
  .output(DescribeEntitiesDetectionJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
