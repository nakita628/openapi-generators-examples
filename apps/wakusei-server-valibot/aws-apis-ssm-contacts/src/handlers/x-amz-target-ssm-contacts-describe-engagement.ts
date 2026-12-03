import { os } from '@orpc/server'
import { DescribeEngagementRequestSchema, DescribeEngagementResultSchema } from '../components'

export const postXAmzTargetSSMContactsDescribeEngagement = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SSMContacts.DescribeEngagement',
    description:
      'Incident Manager uses engagements to engage contacts and escalation plans during an incident. Use this command to describe the engagement that occurred during an incident.',
    successDescription: 'Success',
  })
  .input(DescribeEngagementRequestSchema)
  .output(DescribeEngagementResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
