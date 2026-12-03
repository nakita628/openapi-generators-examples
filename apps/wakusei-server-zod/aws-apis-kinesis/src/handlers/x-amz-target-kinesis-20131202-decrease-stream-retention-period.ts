import { os } from '@orpc/server'
import { DecreaseStreamRetentionPeriodInputSchema } from '../components'

export const postXAmzTargetKinesis20131202DecreaseStreamRetentionPeriod = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Kinesis_20131202.DecreaseStreamRetentionPeriod',
    description:
      "<p>Decreases the Kinesis data stream's retention period, which is the length of time data records are accessible after they are added to the stream. The minimum value of a stream's retention period is 24 hours.</p> <note> <p>When invoking this API, it is recommended you use the <code>StreamARN</code> input parameter rather than the <code>StreamName</code> input parameter.</p> </note> <p>This operation may result in lost data. For example, if the stream's retention period is 48 hours and is decreased to 24 hours, any data already in the stream that is older than 24 hours is inaccessible.</p>",
    successDescription: 'Success',
  })
  .input(DecreaseStreamRetentionPeriodInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
