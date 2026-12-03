import { initTRPC } from '@trpc/server'
import { XAmzTargetDynamoDBStreams20120810DescribeStreamRouter } from './x-amz-target-dynamo-db-streams20120810-describe-stream'
import { XAmzTargetDynamoDBStreams20120810GetRecordsRouter } from './x-amz-target-dynamo-db-streams20120810-get-records'
import { XAmzTargetDynamoDBStreams20120810GetShardIteratorRouter } from './x-amz-target-dynamo-db-streams20120810-get-shard-iterator'
import { XAmzTargetDynamoDBStreams20120810ListStreamsRouter } from './x-amz-target-dynamo-db-streams20120810-list-streams'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetDynamoDBStreams20120810DescribeStream:
    XAmzTargetDynamoDBStreams20120810DescribeStreamRouter,
  XAmzTargetDynamoDBStreams20120810GetRecords: XAmzTargetDynamoDBStreams20120810GetRecordsRouter,
  XAmzTargetDynamoDBStreams20120810GetShardIterator:
    XAmzTargetDynamoDBStreams20120810GetShardIteratorRouter,
  XAmzTargetDynamoDBStreams20120810ListStreams: XAmzTargetDynamoDBStreams20120810ListStreamsRouter,
})
