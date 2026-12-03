import { os } from '@orpc/server'
import { DeleteDatabaseRequestSchema } from '../components'

export const postXAmzTargetTimestream20181101DeleteDatabase = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Timestream_20181101.DeleteDatabase',
    description:
      '<p>Deletes a given Timestream database. <i>This is an irreversible operation. After a database is deleted, the time-series data from its tables cannot be recovered.</i> </p> <note> <p>All tables in the database must be deleted first, or a ValidationException error will be thrown. </p> <p>Due to the nature of distributed retries, the operation can return either success or a ResourceNotFoundException. Clients should consider them equivalent.</p> </note> <p>See <a href="https://docs.aws.amazon.com/timestream/latest/developerguide/code-samples.delete-db.html">code sample</a> for details.</p>',
    successDescription: 'Success',
  })
  .input(DeleteDatabaseRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
