import { initTRPC } from '@trpc/server'
import { XAmzTargetFirehose20150804CreateDeliveryStreamRouter } from './x-amz-target-firehose20150804-create-delivery-stream'
import { XAmzTargetFirehose20150804DeleteDeliveryStreamRouter } from './x-amz-target-firehose20150804-delete-delivery-stream'
import { XAmzTargetFirehose20150804DescribeDeliveryStreamRouter } from './x-amz-target-firehose20150804-describe-delivery-stream'
import { XAmzTargetFirehose20150804ListDeliveryStreamsRouter } from './x-amz-target-firehose20150804-list-delivery-streams'
import { XAmzTargetFirehose20150804ListTagsForDeliveryStreamRouter } from './x-amz-target-firehose20150804-list-tags-for-delivery-stream'
import { XAmzTargetFirehose20150804PutRecordRouter } from './x-amz-target-firehose20150804-put-record'
import { XAmzTargetFirehose20150804PutRecordBatchRouter } from './x-amz-target-firehose20150804-put-record-batch'
import { XAmzTargetFirehose20150804StartDeliveryStreamEncryptionRouter } from './x-amz-target-firehose20150804-start-delivery-stream-encryption'
import { XAmzTargetFirehose20150804StopDeliveryStreamEncryptionRouter } from './x-amz-target-firehose20150804-stop-delivery-stream-encryption'
import { XAmzTargetFirehose20150804TagDeliveryStreamRouter } from './x-amz-target-firehose20150804-tag-delivery-stream'
import { XAmzTargetFirehose20150804UntagDeliveryStreamRouter } from './x-amz-target-firehose20150804-untag-delivery-stream'
import { XAmzTargetFirehose20150804UpdateDestinationRouter } from './x-amz-target-firehose20150804-update-destination'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetFirehose20150804CreateDeliveryStream:
    XAmzTargetFirehose20150804CreateDeliveryStreamRouter,
  XAmzTargetFirehose20150804DeleteDeliveryStream:
    XAmzTargetFirehose20150804DeleteDeliveryStreamRouter,
  XAmzTargetFirehose20150804DescribeDeliveryStream:
    XAmzTargetFirehose20150804DescribeDeliveryStreamRouter,
  XAmzTargetFirehose20150804ListDeliveryStreams:
    XAmzTargetFirehose20150804ListDeliveryStreamsRouter,
  XAmzTargetFirehose20150804ListTagsForDeliveryStream:
    XAmzTargetFirehose20150804ListTagsForDeliveryStreamRouter,
  XAmzTargetFirehose20150804PutRecord: XAmzTargetFirehose20150804PutRecordRouter,
  XAmzTargetFirehose20150804PutRecordBatch: XAmzTargetFirehose20150804PutRecordBatchRouter,
  XAmzTargetFirehose20150804StartDeliveryStreamEncryption:
    XAmzTargetFirehose20150804StartDeliveryStreamEncryptionRouter,
  XAmzTargetFirehose20150804StopDeliveryStreamEncryption:
    XAmzTargetFirehose20150804StopDeliveryStreamEncryptionRouter,
  XAmzTargetFirehose20150804TagDeliveryStream: XAmzTargetFirehose20150804TagDeliveryStreamRouter,
  XAmzTargetFirehose20150804UntagDeliveryStream:
    XAmzTargetFirehose20150804UntagDeliveryStreamRouter,
  XAmzTargetFirehose20150804UpdateDestination: XAmzTargetFirehose20150804UpdateDestinationRouter,
})
