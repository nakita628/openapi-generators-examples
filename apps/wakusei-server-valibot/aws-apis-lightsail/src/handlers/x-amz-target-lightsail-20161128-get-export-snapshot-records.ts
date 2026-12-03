import { os } from '@orpc/server'
import {
  GetExportSnapshotRecordsRequestSchema,
  GetExportSnapshotRecordsResultSchema,
} from '../components'

export const postXAmzTargetLightsail20161128GetExportSnapshotRecords = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetExportSnapshotRecords',
    description:
      '<p>Returns all export snapshot records created as a result of the <code>export snapshot</code> operation.</p> <p>An export snapshot record can be used to create a new Amazon EC2 instance and its related resources with the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_CreateCloudFormationStack.html">CreateCloudFormationStack</a> action.</p>',
    successDescription: 'Success',
  })
  .input(GetExportSnapshotRecordsRequestSchema)
  .output(GetExportSnapshotRecordsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
