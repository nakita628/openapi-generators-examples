import { os } from '@orpc/server'
import {
  StartReplicationTaskAssessmentRunMessageSchema,
  StartReplicationTaskAssessmentRunResponseSchema,
} from '../components'

export const postXAmzTargetAmazonDMSv20160101StartReplicationTaskAssessmentRun = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessmentRun',
    description:
      '<p>Starts a new premigration assessment run for one or more individual assessments of a migration task.</p> <p>The assessments that you can specify depend on the source and target database engine and the migration type defined for the given task. To run this operation, your migration task must already be created. After you run this operation, you can review the status of each individual assessment. You can also run the migration task manually after the assessment run and its individual assessments complete.</p>',
    successDescription: 'Success',
  })
  .input(StartReplicationTaskAssessmentRunMessageSchema)
  .output(StartReplicationTaskAssessmentRunResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
