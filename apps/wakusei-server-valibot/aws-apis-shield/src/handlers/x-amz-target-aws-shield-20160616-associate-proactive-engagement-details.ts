import { os } from '@orpc/server'
import {
  AssociateProactiveEngagementDetailsRequestSchema,
  AssociateProactiveEngagementDetailsResponseSchema,
} from '../components'

export const postXAmzTargetAWSShield20160616AssociateProactiveEngagementDetails = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSShield_20160616.AssociateProactiveEngagementDetails',
    description:
      '<p>Initializes proactive engagement and sets the list of contacts for the Shield Response Team (SRT) to use. You must provide at least one phone number in the emergency contact list. </p> <p>After you have initialized proactive engagement using this call, to disable or enable proactive engagement, use the calls <code>DisableProactiveEngagement</code> and <code>EnableProactiveEngagement</code>. </p> <note> <p>This call defines the list of email addresses and phone numbers that the SRT can use to contact you for escalations to the SRT and to initiate proactive customer support.</p> <p>The contacts that you provide in the request replace any contacts that were already defined. If you already have contacts defined and want to use them, retrieve the list using <code>DescribeEmergencyContactSettings</code> and then provide it to this call. </p> </note>',
    successDescription: 'Success',
  })
  .input(AssociateProactiveEngagementDetailsRequestSchema)
  .output(AssociateProactiveEngagementDetailsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
