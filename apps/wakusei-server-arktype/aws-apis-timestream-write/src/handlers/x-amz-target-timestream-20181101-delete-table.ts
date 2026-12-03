import { os } from '@orpc/server'
import { DeleteTableRequestSchema } from '../components'

export const postXAmzTargetTimestream20181101DeleteTable = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Timestream_20181101.DeleteTable',
    description:
      '<p>Deletes a given Timestream table. This is an irreversible operation. After a Timestream database table is deleted, the time-series data stored in the table cannot be recovered. </p> <note> <p>Due to the nature of distributed retries, the operation can return either success or a ResourceNotFoundException. Clients should consider them equivalent.</p> </note> <p>See <a href="https://docs.aws.amazon.com/timestream/latest/developerguide/code-samples.delete-table.html">code sample</a> for details.</p>',
    successDescription: 'Success',
  })
  .input(DeleteTableRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
