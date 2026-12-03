import { os } from '@orpc/server'
import { StartEngagementRequestSchema, StartEngagementResultSchema } from '../components'

export const postXAmzTargetSSMContactsStartEngagement = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SSMContacts.StartEngagement',
    description:
      'Starts an engagement to a contact or escalation plan. The engagement engages each contact specified in the incident.',
    successDescription: 'Success',
  })
  .input(StartEngagementRequestSchema)
  .output(StartEngagementResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
