import { os } from '@orpc/server'
import {
  UpdateEmergencyContactSettingsRequestSchema,
  UpdateEmergencyContactSettingsResponseSchema,
} from '../components'

export const postXAmzTargetAWSShield20160616UpdateEmergencyContactSettings = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSShield_20160616.UpdateEmergencyContactSettings',
    description:
      'Updates the details of the list of email addresses and phone numbers that the Shield Response Team (SRT) can use to contact you if you have proactive engagement enabled, for escalations to the SRT and to initiate proactive customer support.',
    successDescription: 'Success',
  })
  .input(UpdateEmergencyContactSettingsRequestSchema)
  .output(UpdateEmergencyContactSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
