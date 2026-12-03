import { os } from '@orpc/server'
import { IncreaseStreamRetentionPeriodInputSchema } from '../components'

export const postXAmzTargetKinesis20131202IncreaseStreamRetentionPeriod = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Kinesis_20131202.IncreaseStreamRetentionPeriod',
    description:
      "<p>Increases the Kinesis data stream's retention period, which is the length of time data records are accessible after they are added to the stream. The maximum value of a stream's retention period is 8760 hours (365 days).</p> <note> <p>When invoking this API, it is recommended you use the <code>StreamARN</code> input parameter rather than the <code>StreamName</code> input parameter.</p> </note> <p>If you choose a longer stream retention period, this operation increases the time period during which records that have not yet expired are accessible. However, it does not make previous, expired data (older than the stream's previous retention period) accessible after the operation has been called. For example, if a stream's retention period is set to 24 hours and is increased to 168 hours, any data that is older than 24 hours remains inaccessible to consumer applications.</p>",
    successDescription: 'Success',
  })
  .input(IncreaseStreamRetentionPeriodInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
