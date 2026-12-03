import { initTRPC } from '@trpc/server'
import { createSignalingChannelRouter } from './create-signaling-channel'
import { createStreamRouter } from './create-stream'
import { deleteSignalingChannelRouter } from './delete-signaling-channel'
import { deleteStreamRouter } from './delete-stream'
import { describeEdgeConfigurationRouter } from './describe-edge-configuration'
import { describeImageGenerationConfigurationRouter } from './describe-image-generation-configuration'
import { describeMappedResourceConfigurationRouter } from './describe-mapped-resource-configuration'
import { describeMediaStorageConfigurationRouter } from './describe-media-storage-configuration'
import { describeNotificationConfigurationRouter } from './describe-notification-configuration'
import { describeSignalingChannelRouter } from './describe-signaling-channel'
import { describeStreamRouter } from './describe-stream'
import { getDataEndpointRouter } from './get-data-endpoint'
import { getSignalingChannelEndpointRouter } from './get-signaling-channel-endpoint'
import { listSignalingChannelsRouter } from './list-signaling-channels'
import { listStreamsRouter } from './list-streams'
import { ListTagsForResourceRouter } from './list-tags-for-resource'
import { listTagsForStreamRouter } from './list-tags-for-stream'
import { startEdgeConfigurationUpdateRouter } from './start-edge-configuration-update'
import { TagResourceRouter } from './tag-resource'
import { tagStreamRouter } from './tag-stream'
import { UntagResourceRouter } from './untag-resource'
import { untagStreamRouter } from './untag-stream'
import { updateDataRetentionRouter } from './update-data-retention'
import { updateImageGenerationConfigurationRouter } from './update-image-generation-configuration'
import { updateMediaStorageConfigurationRouter } from './update-media-storage-configuration'
import { updateNotificationConfigurationRouter } from './update-notification-configuration'
import { updateSignalingChannelRouter } from './update-signaling-channel'
import { updateStreamRouter } from './update-stream'

const t = initTRPC.create()

export const appRouter = t.router({
  createSignalingChannel: createSignalingChannelRouter,
  createStream: createStreamRouter,
  deleteSignalingChannel: deleteSignalingChannelRouter,
  deleteStream: deleteStreamRouter,
  describeEdgeConfiguration: describeEdgeConfigurationRouter,
  describeImageGenerationConfiguration: describeImageGenerationConfigurationRouter,
  describeMappedResourceConfiguration: describeMappedResourceConfigurationRouter,
  describeMediaStorageConfiguration: describeMediaStorageConfigurationRouter,
  describeNotificationConfiguration: describeNotificationConfigurationRouter,
  describeSignalingChannel: describeSignalingChannelRouter,
  describeStream: describeStreamRouter,
  getDataEndpoint: getDataEndpointRouter,
  getSignalingChannelEndpoint: getSignalingChannelEndpointRouter,
  listSignalingChannels: listSignalingChannelsRouter,
  listStreams: listStreamsRouter,
  ListTagsForResource: ListTagsForResourceRouter,
  listTagsForStream: listTagsForStreamRouter,
  startEdgeConfigurationUpdate: startEdgeConfigurationUpdateRouter,
  TagResource: TagResourceRouter,
  tagStream: tagStreamRouter,
  UntagResource: UntagResourceRouter,
  untagStream: untagStreamRouter,
  updateDataRetention: updateDataRetentionRouter,
  updateImageGenerationConfiguration: updateImageGenerationConfigurationRouter,
  updateMediaStorageConfiguration: updateMediaStorageConfigurationRouter,
  updateNotificationConfiguration: updateNotificationConfigurationRouter,
  updateSignalingChannel: updateSignalingChannelRouter,
  updateStream: updateStreamRouter,
})
