import { os } from '@orpc/server'
import { UpdateTableRequestSchema, UpdateTableResponseSchema } from '../components'

export const postXAmzTargetTimestream20181101UpdateTable = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Timestream_20181101.UpdateTable',
    description:
      '<p>Modifies the retention duration of the memory store and magnetic store for your Timestream table. Note that the change in retention duration takes effect immediately. For example, if the retention period of the memory store was initially set to 2 hours and then changed to 24 hours, the memory store will be capable of holding 24 hours of data, but will be populated with 24 hours of data 22 hours after this change was made. Timestream does not retrieve data from the magnetic store to populate the memory store. </p> <p>See <a href="https://docs.aws.amazon.com/timestream/latest/developerguide/code-samples.update-table.html">code sample</a> for details.</p>',
    successDescription: 'Success',
  })
  .input(UpdateTableRequestSchema)
  .output(UpdateTableResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
