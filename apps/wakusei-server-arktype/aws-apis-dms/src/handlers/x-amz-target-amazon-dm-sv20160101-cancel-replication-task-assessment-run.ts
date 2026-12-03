import { os } from '@orpc/server'
import {
  CancelReplicationTaskAssessmentRunMessageSchema,
  CancelReplicationTaskAssessmentRunResponseSchema,
} from '../components'

export const postXAmzTargetAmazonDMSv20160101CancelReplicationTaskAssessmentRun = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.CancelReplicationTaskAssessmentRun',
    description:
      "<p>Cancels a single premigration assessment run.</p> <p>This operation prevents any individual assessments from running if they haven't started running. It also attempts to cancel any individual assessments that are currently running.</p>",
    successDescription: 'Success',
  })
  .input(CancelReplicationTaskAssessmentRunMessageSchema)
  .output(CancelReplicationTaskAssessmentRunResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
