import { os } from '@orpc/server'
import {
  DescribeEmergencyContactSettingsRequestSchema,
  DescribeEmergencyContactSettingsResponseSchema,
} from '../components'

export const postXAmzTargetAWSShield20160616DescribeEmergencyContactSettings = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSShield_20160616.DescribeEmergencyContactSettings',
    description:
      'A list of email addresses and phone numbers that the Shield Response Team (SRT) can use to contact you if you have proactive engagement enabled, for escalations to the SRT and to initiate proactive customer support.',
    successDescription: 'Success',
  })
  .input(DescribeEmergencyContactSettingsRequestSchema)
  .output(DescribeEmergencyContactSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
