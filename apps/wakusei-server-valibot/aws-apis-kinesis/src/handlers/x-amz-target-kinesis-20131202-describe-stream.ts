import { os } from '@orpc/server'
import * as v from 'valibot'
import { DescribeStreamOutputSchema, StreamARNSchema, StreamNameSchema } from '../components'

export const postXAmzTargetKinesis20131202DescribeStream = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Kinesis_20131202.DescribeStream',
    description:
      '<p>Describes the specified Kinesis data stream.</p> <note> <p>This API has been revised. It\'s highly recommended that you use the <a>DescribeStreamSummary</a> API to get a summarized description of the specified Kinesis data stream and the <a>ListShards</a> API to list the shards in a specified data stream and obtain information about each shard. </p> </note> <note> <p>When invoking this API, it is recommended you use the <code>StreamARN</code> input parameter rather than the <code>StreamName</code> input parameter.</p> </note> <p>The information returned includes the stream name, Amazon Resource Name (ARN), creation time, enhanced metric configuration, and shard map. The shard map is an array of shard objects. For each shard object, there is the hash key and sequence number ranges that the shard spans, and the IDs of any earlier shards that played in a role in creating the shard. Every record ingested in the stream is identified by a sequence number, which is assigned when the record is put into the stream.</p> <p>You can limit the number of shards returned by each call. For more information, see <a href="https://docs.aws.amazon.com/kinesis/latest/dev/kinesis-using-sdk-java-retrieve-shards.html">Retrieving Shards from a Stream</a> in the <i>Amazon Kinesis Data Streams Developer Guide</i>.</p> <p>There are no guarantees about the chronological order shards returned. To process shards in chronological order, use the ID of the parent shard to track the lineage to the oldest shard.</p> <p>This operation has a limit of 10 transactions per second per account.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Limit: v.optional(v.string()),
      ExclusiveStartShardId: v.optional(v.string()),
      StreamName: v.optional(
        v.intersect([
          StreamNameSchema,
          v.pipe(v.any(), v.description('The name of the stream to describe.')),
        ]),
      ),
      StreamARN: v.optional(
        v.intersect([StreamARNSchema, v.pipe(v.any(), v.description('The ARN of the stream.'))]),
      ),
    }),
  )
  .output(DescribeStreamOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
