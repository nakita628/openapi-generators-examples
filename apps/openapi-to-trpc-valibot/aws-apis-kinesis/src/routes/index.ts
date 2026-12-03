import { initTRPC } from '@trpc/server'
import { XAmzTargetKinesis20131202AddTagsToStreamRouter } from './x-amz-target-kinesis20131202-add-tags-to-stream'
import { XAmzTargetKinesis20131202CreateStreamRouter } from './x-amz-target-kinesis20131202-create-stream'
import { XAmzTargetKinesis20131202DecreaseStreamRetentionPeriodRouter } from './x-amz-target-kinesis20131202-decrease-stream-retention-period'
import { XAmzTargetKinesis20131202DeleteStreamRouter } from './x-amz-target-kinesis20131202-delete-stream'
import { XAmzTargetKinesis20131202DeregisterStreamConsumerRouter } from './x-amz-target-kinesis20131202-deregister-stream-consumer'
import { XAmzTargetKinesis20131202DescribeLimitsRouter } from './x-amz-target-kinesis20131202-describe-limits'
import { XAmzTargetKinesis20131202DescribeStreamRouter } from './x-amz-target-kinesis20131202-describe-stream'
import { XAmzTargetKinesis20131202DescribeStreamConsumerRouter } from './x-amz-target-kinesis20131202-describe-stream-consumer'
import { XAmzTargetKinesis20131202DescribeStreamSummaryRouter } from './x-amz-target-kinesis20131202-describe-stream-summary'
import { XAmzTargetKinesis20131202DisableEnhancedMonitoringRouter } from './x-amz-target-kinesis20131202-disable-enhanced-monitoring'
import { XAmzTargetKinesis20131202EnableEnhancedMonitoringRouter } from './x-amz-target-kinesis20131202-enable-enhanced-monitoring'
import { XAmzTargetKinesis20131202GetRecordsRouter } from './x-amz-target-kinesis20131202-get-records'
import { XAmzTargetKinesis20131202GetShardIteratorRouter } from './x-amz-target-kinesis20131202-get-shard-iterator'
import { XAmzTargetKinesis20131202IncreaseStreamRetentionPeriodRouter } from './x-amz-target-kinesis20131202-increase-stream-retention-period'
import { XAmzTargetKinesis20131202ListShardsRouter } from './x-amz-target-kinesis20131202-list-shards'
import { XAmzTargetKinesis20131202ListStreamConsumersRouter } from './x-amz-target-kinesis20131202-list-stream-consumers'
import { XAmzTargetKinesis20131202ListStreamsRouter } from './x-amz-target-kinesis20131202-list-streams'
import { XAmzTargetKinesis20131202ListTagsForStreamRouter } from './x-amz-target-kinesis20131202-list-tags-for-stream'
import { XAmzTargetKinesis20131202MergeShardsRouter } from './x-amz-target-kinesis20131202-merge-shards'
import { XAmzTargetKinesis20131202PutRecordRouter } from './x-amz-target-kinesis20131202-put-record'
import { XAmzTargetKinesis20131202PutRecordsRouter } from './x-amz-target-kinesis20131202-put-records'
import { XAmzTargetKinesis20131202RegisterStreamConsumerRouter } from './x-amz-target-kinesis20131202-register-stream-consumer'
import { XAmzTargetKinesis20131202RemoveTagsFromStreamRouter } from './x-amz-target-kinesis20131202-remove-tags-from-stream'
import { XAmzTargetKinesis20131202SplitShardRouter } from './x-amz-target-kinesis20131202-split-shard'
import { XAmzTargetKinesis20131202StartStreamEncryptionRouter } from './x-amz-target-kinesis20131202-start-stream-encryption'
import { XAmzTargetKinesis20131202StopStreamEncryptionRouter } from './x-amz-target-kinesis20131202-stop-stream-encryption'
import { XAmzTargetKinesis20131202UpdateShardCountRouter } from './x-amz-target-kinesis20131202-update-shard-count'
import { XAmzTargetKinesis20131202UpdateStreamModeRouter } from './x-amz-target-kinesis20131202-update-stream-mode'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetKinesis20131202AddTagsToStream: XAmzTargetKinesis20131202AddTagsToStreamRouter,
  XAmzTargetKinesis20131202CreateStream: XAmzTargetKinesis20131202CreateStreamRouter,
  XAmzTargetKinesis20131202DecreaseStreamRetentionPeriod:
    XAmzTargetKinesis20131202DecreaseStreamRetentionPeriodRouter,
  XAmzTargetKinesis20131202DeleteStream: XAmzTargetKinesis20131202DeleteStreamRouter,
  XAmzTargetKinesis20131202DeregisterStreamConsumer:
    XAmzTargetKinesis20131202DeregisterStreamConsumerRouter,
  XAmzTargetKinesis20131202DescribeLimits: XAmzTargetKinesis20131202DescribeLimitsRouter,
  XAmzTargetKinesis20131202DescribeStream: XAmzTargetKinesis20131202DescribeStreamRouter,
  XAmzTargetKinesis20131202DescribeStreamConsumer:
    XAmzTargetKinesis20131202DescribeStreamConsumerRouter,
  XAmzTargetKinesis20131202DescribeStreamSummary:
    XAmzTargetKinesis20131202DescribeStreamSummaryRouter,
  XAmzTargetKinesis20131202DisableEnhancedMonitoring:
    XAmzTargetKinesis20131202DisableEnhancedMonitoringRouter,
  XAmzTargetKinesis20131202EnableEnhancedMonitoring:
    XAmzTargetKinesis20131202EnableEnhancedMonitoringRouter,
  XAmzTargetKinesis20131202GetRecords: XAmzTargetKinesis20131202GetRecordsRouter,
  XAmzTargetKinesis20131202GetShardIterator: XAmzTargetKinesis20131202GetShardIteratorRouter,
  XAmzTargetKinesis20131202IncreaseStreamRetentionPeriod:
    XAmzTargetKinesis20131202IncreaseStreamRetentionPeriodRouter,
  XAmzTargetKinesis20131202ListShards: XAmzTargetKinesis20131202ListShardsRouter,
  XAmzTargetKinesis20131202ListStreamConsumers: XAmzTargetKinesis20131202ListStreamConsumersRouter,
  XAmzTargetKinesis20131202ListStreams: XAmzTargetKinesis20131202ListStreamsRouter,
  XAmzTargetKinesis20131202ListTagsForStream: XAmzTargetKinesis20131202ListTagsForStreamRouter,
  XAmzTargetKinesis20131202MergeShards: XAmzTargetKinesis20131202MergeShardsRouter,
  XAmzTargetKinesis20131202PutRecord: XAmzTargetKinesis20131202PutRecordRouter,
  XAmzTargetKinesis20131202PutRecords: XAmzTargetKinesis20131202PutRecordsRouter,
  XAmzTargetKinesis20131202RegisterStreamConsumer:
    XAmzTargetKinesis20131202RegisterStreamConsumerRouter,
  XAmzTargetKinesis20131202RemoveTagsFromStream:
    XAmzTargetKinesis20131202RemoveTagsFromStreamRouter,
  XAmzTargetKinesis20131202SplitShard: XAmzTargetKinesis20131202SplitShardRouter,
  XAmzTargetKinesis20131202StartStreamEncryption:
    XAmzTargetKinesis20131202StartStreamEncryptionRouter,
  XAmzTargetKinesis20131202StopStreamEncryption:
    XAmzTargetKinesis20131202StopStreamEncryptionRouter,
  XAmzTargetKinesis20131202UpdateShardCount: XAmzTargetKinesis20131202UpdateShardCountRouter,
  XAmzTargetKinesis20131202UpdateStreamMode: XAmzTargetKinesis20131202UpdateStreamModeRouter,
})
