import { os } from '@orpc/server'
import {
  DisableProactiveEngagementRequestSchema,
  DisableProactiveEngagementResponseSchema,
} from '../components'

export const postXAmzTargetAWSShield20160616DisableProactiveEngagement = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSShield_20160616.DisableProactiveEngagement',
    description:
      'Removes authorization from the Shield Response Team (SRT) to notify contacts about escalations to the SRT and to initiate proactive customer support.',
    successDescription: 'Success',
  })
  .input(DisableProactiveEngagementRequestSchema)
  .output(DisableProactiveEngagementResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
