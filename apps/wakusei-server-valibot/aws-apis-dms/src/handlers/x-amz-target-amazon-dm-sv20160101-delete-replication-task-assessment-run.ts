import { os } from '@orpc/server'
import {
  DeleteReplicationTaskAssessmentRunMessageSchema,
  DeleteReplicationTaskAssessmentRunResponseSchema,
} from '../components'

export const postXAmzTargetAmazonDMSv20160101DeleteReplicationTaskAssessmentRun = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTaskAssessmentRun',
    description:
      '<p>Deletes the record of a single premigration assessment run.</p> <p>This operation removes all metadata that DMS maintains about this assessment run. However, the operation leaves untouched all information about this assessment run that is stored in your Amazon S3 bucket.</p>',
    successDescription: 'Success',
  })
  .input(DeleteReplicationTaskAssessmentRunMessageSchema)
  .output(DeleteReplicationTaskAssessmentRunResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
