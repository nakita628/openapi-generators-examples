import { initTRPC } from '@trpc/server'
import { BatchGetChannelRouter } from './batch-get-channel'
import { BatchGetStreamKeyRouter } from './batch-get-stream-key'
import { CreateChannelRouter } from './create-channel'
import { CreateRecordingConfigurationRouter } from './create-recording-configuration'
import { CreateStreamKeyRouter } from './create-stream-key'
import { DeleteChannelRouter } from './delete-channel'
import { DeletePlaybackKeyPairRouter } from './delete-playback-key-pair'
import { DeleteRecordingConfigurationRouter } from './delete-recording-configuration'
import { DeleteStreamKeyRouter } from './delete-stream-key'
import { GetChannelRouter } from './get-channel'
import { GetPlaybackKeyPairRouter } from './get-playback-key-pair'
import { GetRecordingConfigurationRouter } from './get-recording-configuration'
import { GetStreamRouter } from './get-stream'
import { GetStreamKeyRouter } from './get-stream-key'
import { GetStreamSessionRouter } from './get-stream-session'
import { ImportPlaybackKeyPairRouter } from './import-playback-key-pair'
import { ListChannelsRouter } from './list-channels'
import { ListPlaybackKeyPairsRouter } from './list-playback-key-pairs'
import { ListRecordingConfigurationsRouter } from './list-recording-configurations'
import { ListStreamKeysRouter } from './list-stream-keys'
import { ListStreamSessionsRouter } from './list-stream-sessions'
import { ListStreamsRouter } from './list-streams'
import { tagsRouter } from './tags'
import { PutMetadataRouter } from './put-metadata'
import { StopStreamRouter } from './stop-stream'
import { UpdateChannelRouter } from './update-channel'

const t = initTRPC.create()

export const appRouter = t.router({
  BatchGetChannel: BatchGetChannelRouter,
  BatchGetStreamKey: BatchGetStreamKeyRouter,
  CreateChannel: CreateChannelRouter,
  CreateRecordingConfiguration: CreateRecordingConfigurationRouter,
  CreateStreamKey: CreateStreamKeyRouter,
  DeleteChannel: DeleteChannelRouter,
  DeletePlaybackKeyPair: DeletePlaybackKeyPairRouter,
  DeleteRecordingConfiguration: DeleteRecordingConfigurationRouter,
  DeleteStreamKey: DeleteStreamKeyRouter,
  GetChannel: GetChannelRouter,
  GetPlaybackKeyPair: GetPlaybackKeyPairRouter,
  GetRecordingConfiguration: GetRecordingConfigurationRouter,
  GetStream: GetStreamRouter,
  GetStreamKey: GetStreamKeyRouter,
  GetStreamSession: GetStreamSessionRouter,
  ImportPlaybackKeyPair: ImportPlaybackKeyPairRouter,
  ListChannels: ListChannelsRouter,
  ListPlaybackKeyPairs: ListPlaybackKeyPairsRouter,
  ListRecordingConfigurations: ListRecordingConfigurationsRouter,
  ListStreamKeys: ListStreamKeysRouter,
  ListStreamSessions: ListStreamSessionsRouter,
  ListStreams: ListStreamsRouter,
  tags: tagsRouter,
  PutMetadata: PutMetadataRouter,
  StopStream: StopStreamRouter,
  UpdateChannel: UpdateChannelRouter,
})
