import { os } from '@orpc/server'
import { DescribeStreamSummaryInputSchema, DescribeStreamSummaryOutputSchema } from '../components'

export const postXAmzTargetKinesis20131202DescribeStreamSummary = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Kinesis_20131202.DescribeStreamSummary',
    description:
      '<p>Provides a summarized description of the specified Kinesis data stream without the shard list.</p> <note> <p>When invoking this API, it is recommended you use the <code>StreamARN</code> input parameter rather than the <code>StreamName</code> input parameter.</p> </note> <p>The information returned includes the stream name, Amazon Resource Name (ARN), status, record retention period, approximate creation time, monitoring, encryption details, and open shard count. </p> <p> <a>DescribeStreamSummary</a> has a limit of 20 transactions per second per account.</p>',
    successDescription: 'Success',
  })
  .input(DescribeStreamSummaryInputSchema)
  .output(DescribeStreamSummaryOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
