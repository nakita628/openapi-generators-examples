import { os } from '@orpc/server'
import { StopEngagementRequestSchema, StopEngagementResultSchema } from '../components'

export const postXAmzTargetSSMContactsStopEngagement = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SSMContacts.StopEngagement',
    description:
      "Stops an engagement before it finishes the final stage of the escalation plan or engagement plan. Further contacts aren't engaged.",
    successDescription: 'Success',
  })
  .input(StopEngagementRequestSchema)
  .output(StopEngagementResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
