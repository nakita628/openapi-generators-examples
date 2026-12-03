import { os } from '@orpc/server'
import {
  EnableProactiveEngagementRequestSchema,
  EnableProactiveEngagementResponseSchema,
} from '../components'

export const postXAmzTargetAWSShield20160616EnableProactiveEngagement = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSShield_20160616.EnableProactiveEngagement',
    description:
      'Authorizes the Shield Response Team (SRT) to use email and phone to notify contacts about escalations to the SRT and to initiate proactive customer support.',
    successDescription: 'Success',
  })
  .input(EnableProactiveEngagementRequestSchema)
  .output(EnableProactiveEngagementResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
