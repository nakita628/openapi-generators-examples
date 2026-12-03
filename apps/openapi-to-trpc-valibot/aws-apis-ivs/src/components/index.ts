import * as v from 'valibot'

export const ChannelArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type ChannelArnSchema = v.InferOutput<typeof ChannelArnSchema>

export const IsAuthorizedSchema = v.boolean()

export type IsAuthorizedSchema = v.InferOutput<typeof IsAuthorizedSchema>

export const IngestEndpointSchema = v.string()

export type IngestEndpointSchema = v.InferOutput<typeof IngestEndpointSchema>

export const InsecureIngestSchema = v.boolean()

export type InsecureIngestSchema = v.InferOutput<typeof InsecureIngestSchema>

export const ChannelLatencyModeSchema = v.picklist(['NORMAL', 'LOW'])

export type ChannelLatencyModeSchema = v.InferOutput<typeof ChannelLatencyModeSchema>

export const ChannelNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9-_]*$/),
  v.minCodePoints(0),
  v.maxCodePoints(128),
)

export type ChannelNameSchema = v.InferOutput<typeof ChannelNameSchema>

export const PlaybackURLSchema = v.string()

export type PlaybackURLSchema = v.InferOutput<typeof PlaybackURLSchema>

export const ChannelRecordingConfigurationArnSchema = v.pipe(
  v.string(),
  v.regex(/^$|^arn:aws:ivs:[a-z0-9-]+:[0-9]+:recording-configuration\/[a-zA-Z0-9-]+$/),
  v.minCodePoints(0),
  v.maxCodePoints(128),
)

export type ChannelRecordingConfigurationArnSchema = v.InferOutput<
  typeof ChannelRecordingConfigurationArnSchema
>

export const TagValueSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256))

export type TagValueSchema = v.InferOutput<typeof TagValueSchema>

export const TagsSchema = v.record(v.string(), TagValueSchema)

export type TagsSchema = v.InferOutput<typeof TagsSchema>

export const ChannelTypeSchema = v.picklist(['BASIC', 'STANDARD'])

export type ChannelTypeSchema = v.InferOutput<typeof ChannelTypeSchema>

export const ChannelSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([ChannelArnSchema, v.pipe(v.any(), v.description('Channel ARN.'))]),
      authorized: v.intersect([
        IsAuthorizedSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether the channel is private (enabled for playback authorization). Default: <code>false</code>.',
          ),
        ),
      ]),
      ingestEndpoint: v.intersect([
        IngestEndpointSchema,
        v.pipe(
          v.any(),
          v.description(
            'Channel ingest endpoint, part of the definition of an ingest server, used when you set up streaming software.',
          ),
        ),
      ]),
      insecureIngest: v.intersect([
        InsecureIngestSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether the channel allows insecure RTMP ingest. Default: <code>false</code>.',
          ),
        ),
      ]),
      latencyMode: v.intersect([
        ChannelLatencyModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Channel latency mode. Use <code>NORMAL</code> to broadcast and deliver live video up to Full HD. Use <code>LOW</code> for near-real-time interaction with viewers. Default: <code>LOW</code>. (Note: In the Amazon IVS console, <code>LOW</code> and <code>NORMAL</code> correspond to Ultra-low and Standard, respectively.)',
          ),
        ),
      ]),
      name: v.intersect([ChannelNameSchema, v.pipe(v.any(), v.description('Channel name.'))]),
      playbackUrl: v.intersect([
        PlaybackURLSchema,
        v.pipe(v.any(), v.description('Channel playback URL.')),
      ]),
      recordingConfigurationArn: v.intersect([
        ChannelRecordingConfigurationArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'Recording-configuration ARN. A value other than an empty string indicates that recording is enabled. Default: "" (empty string, recording is disabled).',
          ),
        ),
      ]),
      tags: v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Tags attached to the resource. Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
          ),
        ),
      ]),
      type: v.intersect([
        ChannelTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Channel type, which determines the allowable resolution and bitrate. <i>If you exceed the allowable resolution or bitrate, the stream probably will disconnect immediately.</i> Default: <code>STANDARD</code>. Valid values:</p> <ul> <li> <p> <code>STANDARD</code>: Video is transcoded: multiple qualities are generated from the original input, to automatically give viewers the best experience for their devices and network conditions. Transcoding allows higher playback quality across a range of download speeds. Resolution can be up to 1080p and bitrate can be up to 8.5 Mbps. Audio is transcoded only for renditions 360p and below; above that, audio is passed through. This is the default.</p> </li> <li> <p> <code>BASIC</code>: Video is transmuxed: Amazon IVS delivers the original input to viewers. The viewer’s video-quality choice is limited to the original input. Resolution can be up to 1080p and bitrate can be up to 1.5 Mbps for 480p and up to 3.5 Mbps for resolutions between 480p and 1080p.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Object specifying a channel.'),
)

export type ChannelSchema = v.InferOutput<typeof ChannelSchema>

export const ChannelsSchema = v.array(ChannelSchema)

export type ChannelsSchema = v.InferOutput<typeof ChannelsSchema>

export const ResourceArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:[a-z-]\/[a-zA-Z0-9-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type ResourceArnSchema = v.InferOutput<typeof ResourceArnSchema>

export const ErrorCodeSchema = v.string()

export type ErrorCodeSchema = v.InferOutput<typeof ErrorCodeSchema>

export const ErrorMessageSchema = v.string()

export type ErrorMessageSchema = v.InferOutput<typeof ErrorMessageSchema>

export const BatchErrorSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([ResourceArnSchema, v.pipe(v.any(), v.description('Channel ARN.'))]),
      code: v.intersect([ErrorCodeSchema, v.pipe(v.any(), v.description('Error code.'))]),
      message: v.intersect([
        ErrorMessageSchema,
        v.pipe(v.any(), v.description('Error message, determined by the application.')),
      ]),
    }),
  ),
  v.description('Error related to a specific channel, specified by its ARN.'),
)

export type BatchErrorSchema = v.InferOutput<typeof BatchErrorSchema>

export const BatchErrorsSchema = v.array(BatchErrorSchema)

export type BatchErrorsSchema = v.InferOutput<typeof BatchErrorsSchema>

export const BatchGetChannelResponseSchema = v.partial(
  v.object({
    channels: v.intersect([ChannelsSchema, v.pipe(v.any(), v.description('<p/>'))]),
    errors: v.intersect([
      BatchErrorsSchema,
      v.pipe(
        v.any(),
        v.description('Each error object is related to a specific ARN in the request.'),
      ),
    ]),
  }),
)

export type BatchGetChannelResponseSchema = v.InferOutput<typeof BatchGetChannelResponseSchema>

export const StreamKeyArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:stream-key\/[a-zA-Z0-9-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type StreamKeyArnSchema = v.InferOutput<typeof StreamKeyArnSchema>

export const StreamKeyValueSchema = v.string()

export type StreamKeyValueSchema = v.InferOutput<typeof StreamKeyValueSchema>

export const StreamKeySchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([StreamKeyArnSchema, v.pipe(v.any(), v.description('Stream-key ARN.'))]),
      channelArn: v.intersect([
        ChannelArnSchema,
        v.pipe(v.any(), v.description('Channel ARN for the stream.')),
      ]),
      tags: v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Tags attached to the resource. Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
          ),
        ),
      ]),
      value: v.intersect([
        StreamKeyValueSchema,
        v.pipe(v.any(), v.description('Stream-key value.')),
      ]),
    }),
  ),
  v.description('Object specifying a stream key.'),
)

export type StreamKeySchema = v.InferOutput<typeof StreamKeySchema>

export const StreamKeysSchema = v.array(StreamKeySchema)

export type StreamKeysSchema = v.InferOutput<typeof StreamKeysSchema>

export const BatchGetStreamKeyResponseSchema = v.partial(
  v.object({
    errors: v.intersect([BatchErrorsSchema, v.pipe(v.any(), v.description('<p/>'))]),
    streamKeys: v.intersect([StreamKeysSchema, v.pipe(v.any(), v.description('<p/>'))]),
  }),
)

export type BatchGetStreamKeyResponseSchema = v.InferOutput<typeof BatchGetStreamKeyResponseSchema>

export const CreateChannelResponseSchema = v.partial(
  v.object({
    channel: v.intersect([ChannelSchema, v.pipe(v.any(), v.description('<p/>'))]),
    streamKey: v.intersect([StreamKeySchema, v.pipe(v.any(), v.description('<p/>'))]),
  }),
)

export type CreateChannelResponseSchema = v.InferOutput<typeof CreateChannelResponseSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundExceptionSchema = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedExceptionSchema = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const ValidationExceptionSchema = v.any()

export type ValidationExceptionSchema = v.InferOutput<typeof ValidationExceptionSchema>

export const PendingVerificationSchema = v.any()

export type PendingVerificationSchema = v.InferOutput<typeof PendingVerificationSchema>

export const ServiceQuotaExceededExceptionSchema = v.any()

export type ServiceQuotaExceededExceptionSchema = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const RecordingConfigurationArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:aws:ivs:[a-z0-9-]+:[0-9]+:recording-configuration\/[a-zA-Z0-9-]+$/),
  v.minCodePoints(0),
  v.maxCodePoints(128),
)

export type RecordingConfigurationArnSchema = v.InferOutput<typeof RecordingConfigurationArnSchema>

export const S3DestinationBucketNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-z0-9-.]+$/),
  v.minCodePoints(3),
  v.maxCodePoints(63),
)

export type S3DestinationBucketNameSchema = v.InferOutput<typeof S3DestinationBucketNameSchema>

export const S3DestinationConfigurationSchema = v.pipe(
  v.object({
    bucketName: v.intersect([
      S3DestinationBucketNameSchema,
      v.pipe(
        v.any(),
        v.description('Location (S3 bucket name) where recorded videos will be stored.'),
      ),
    ]),
  }),
  v.description(
    'A complex type that describes an S3 location where recorded videos will be stored.',
  ),
)

export type S3DestinationConfigurationSchema = v.InferOutput<
  typeof S3DestinationConfigurationSchema
>

export const DestinationConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      s3: v.intersect([
        S3DestinationConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('An S3 destination configuration where recorded videos will be stored.'),
        ),
      ]),
    }),
  ),
  v.description(
    'A complex type that describes a location where recorded videos will be stored. Each member represents a type of destination configuration. For recording, you define one and only one type of destination configuration.',
  ),
)

export type DestinationConfigurationSchema = v.InferOutput<typeof DestinationConfigurationSchema>

export const RecordingConfigurationNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9-_]*$/),
  v.minCodePoints(0),
  v.maxCodePoints(128),
)

export type RecordingConfigurationNameSchema = v.InferOutput<
  typeof RecordingConfigurationNameSchema
>

export const RecordingReconnectWindowSecondsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(300),
)

export type RecordingReconnectWindowSecondsSchema = v.InferOutput<
  typeof RecordingReconnectWindowSecondsSchema
>

export const RecordingConfigurationStateSchema = v.picklist(['CREATING', 'CREATE_FAILED', 'ACTIVE'])

export type RecordingConfigurationStateSchema = v.InferOutput<
  typeof RecordingConfigurationStateSchema
>

export const RecordingModeSchema = v.picklist(['DISABLED', 'INTERVAL'])

export type RecordingModeSchema = v.InferOutput<typeof RecordingModeSchema>

export const TargetIntervalSecondsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(60),
)

export type TargetIntervalSecondsSchema = v.InferOutput<typeof TargetIntervalSecondsSchema>

export const ThumbnailConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      recordingMode: v.intersect([
        RecordingModeSchema,
        v.pipe(v.any(), v.description('Thumbnail recording mode. Default: <code>INTERVAL</code>.')),
      ]),
      targetIntervalSeconds: v.intersect([
        TargetIntervalSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The targeted thumbnail-generation interval in seconds. This is configurable (and required) only if <code>recordingMode</code> is <code>INTERVAL</code>. Default: 60.</p> <p> <b>Important:</b> Setting a value for <code>targetIntervalSeconds</code> does not guarantee that thumbnails are generated at the specified interval. For thumbnails to be generated at the <code>targetIntervalSeconds</code> interval, the <code>IDR/Keyframe</code> value for the input video must be less than the <code>targetIntervalSeconds</code> value. See <a href="https://docs.aws.amazon.com/ivs/latest/userguide/streaming-config.html"> Amazon IVS Streaming Configuration</a> for information on setting <code>IDR/Keyframe</code> to the recommended value in video-encoder settings.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('An object representing a configuration of thumbnails for recorded video.'),
)

export type ThumbnailConfigurationSchema = v.InferOutput<typeof ThumbnailConfigurationSchema>

export const RecordingConfigurationSchema = v.pipe(
  v.object({
    arn: v.intersect([
      RecordingConfigurationArnSchema,
      v.pipe(v.any(), v.description('Recording-configuration ARN.')),
    ]),
    destinationConfiguration: v.intersect([
      DestinationConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'A complex type that contains information about where recorded video will be stored.',
        ),
      ),
    ]),
    name: v.optional(
      v.intersect([
        RecordingConfigurationNameSchema,
        v.pipe(
          v.any(),
          v.description('Recording-configuration name. The value does not need to be unique.'),
        ),
      ]),
    ),
    recordingReconnectWindowSeconds: v.optional(
      v.intersect([
        RecordingReconnectWindowSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            'If a broadcast disconnects and then reconnects within the specified interval, the multiple streams will be considered a single broadcast and merged together. Default: 0.',
          ),
        ),
      ]),
    ),
    state: v.intersect([
      RecordingConfigurationStateSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates the current state of the recording configuration. When the state is <code>ACTIVE</code>, the configuration is ready for recording a channel stream.',
        ),
      ),
    ]),
    tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Tags attached to the resource. Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
          ),
        ),
      ]),
    ),
    thumbnailConfiguration: v.optional(
      v.intersect([
        ThumbnailConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'A complex type that allows you to enable/disable the recording of thumbnails for a live session and modify the interval at which thumbnails are generated for the live session.',
          ),
        ),
      ]),
    ),
  }),
  v.description('An object representing a configuration to record a channel stream.'),
)

export type RecordingConfigurationSchema = v.InferOutput<typeof RecordingConfigurationSchema>

export const CreateRecordingConfigurationResponseSchema = v.partial(
  v.object({
    recordingConfiguration: v.intersect([
      RecordingConfigurationSchema,
      v.pipe(v.any(), v.description('<zonbook></zonbook><xhtml></xhtml>')),
    ]),
  }),
)

export type CreateRecordingConfigurationResponseSchema = v.InferOutput<
  typeof CreateRecordingConfigurationResponseSchema
>

export const InternalServerExceptionSchema = v.any()

export type InternalServerExceptionSchema = v.InferOutput<typeof InternalServerExceptionSchema>

export const ConflictExceptionSchema = v.any()

export type ConflictExceptionSchema = v.InferOutput<typeof ConflictExceptionSchema>

export const CreateStreamKeyResponseSchema = v.partial(
  v.object({
    streamKey: v.intersect([
      StreamKeySchema,
      v.pipe(
        v.any(),
        v.description('Stream key used to authenticate an RTMPS stream for ingestion.'),
      ),
    ]),
  }),
)

export type CreateStreamKeyResponseSchema = v.InferOutput<typeof CreateStreamKeyResponseSchema>

export const DeletePlaybackKeyPairResponseSchema = v.partial(v.object({}))

export type DeletePlaybackKeyPairResponseSchema = v.InferOutput<
  typeof DeletePlaybackKeyPairResponseSchema
>

export const GetChannelResponseSchema = v.partial(
  v.object({ channel: v.intersect([ChannelSchema, v.pipe(v.any(), v.description('<p/>'))]) }),
)

export type GetChannelResponseSchema = v.InferOutput<typeof GetChannelResponseSchema>

export const PlaybackKeyPairArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:playback-key\/[a-zA-Z0-9-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type PlaybackKeyPairArnSchema = v.InferOutput<typeof PlaybackKeyPairArnSchema>

export const PlaybackKeyPairFingerprintSchema = v.string()

export type PlaybackKeyPairFingerprintSchema = v.InferOutput<
  typeof PlaybackKeyPairFingerprintSchema
>

export const PlaybackKeyPairNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9-_]*$/),
  v.minCodePoints(0),
  v.maxCodePoints(128),
)

export type PlaybackKeyPairNameSchema = v.InferOutput<typeof PlaybackKeyPairNameSchema>

export const PlaybackKeyPairSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([PlaybackKeyPairArnSchema, v.pipe(v.any(), v.description('Key-pair ARN.'))]),
      fingerprint: v.intersect([
        PlaybackKeyPairFingerprintSchema,
        v.pipe(v.any(), v.description('Key-pair identifier.')),
      ]),
      name: v.intersect([
        PlaybackKeyPairNameSchema,
        v.pipe(
          v.any(),
          v.description('Playback-key-pair name. The value does not need to be unique.'),
        ),
      ]),
      tags: v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Tags attached to the resource. Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A key pair used to sign and validate a playback authorization token.'),
)

export type PlaybackKeyPairSchema = v.InferOutput<typeof PlaybackKeyPairSchema>

export const GetPlaybackKeyPairResponseSchema = v.partial(
  v.object({
    keyPair: v.intersect([
      PlaybackKeyPairSchema,
      v.pipe(v.any(), v.description('<zonbook></zonbook><xhtml></xhtml>')),
    ]),
  }),
)

export type GetPlaybackKeyPairResponseSchema = v.InferOutput<
  typeof GetPlaybackKeyPairResponseSchema
>

export const GetRecordingConfigurationResponseSchema = v.partial(
  v.object({
    recordingConfiguration: v.intersect([
      RecordingConfigurationSchema,
      v.pipe(v.any(), v.description('<zonbook></zonbook><xhtml></xhtml>')),
    ]),
  }),
)

export type GetRecordingConfigurationResponseSchema = v.InferOutput<
  typeof GetRecordingConfigurationResponseSchema
>

export const StreamHealthSchema = v.picklist(['HEALTHY', 'STARVING', 'UNKNOWN'])

export type StreamHealthSchema = v.InferOutput<typeof StreamHealthSchema>

export const StreamStartTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type StreamStartTimeSchema = v.InferOutput<typeof StreamStartTimeSchema>

export const StreamStateSchema = v.picklist(['LIVE', 'OFFLINE'])

export type StreamStateSchema = v.InferOutput<typeof StreamStateSchema>

export const StreamIdSchema = v.pipe(v.string(), v.regex(/^st-[a-zA-Z0-9]+$/), v.codePoints(26))

export type StreamIdSchema = v.InferOutput<typeof StreamIdSchema>

export const StreamViewerCountSchema = v.pipe(v.number(), v.integer())

export type StreamViewerCountSchema = v.InferOutput<typeof StreamViewerCountSchema>

export const StreamSchema = v.pipe(
  v.partial(
    v.object({
      channelArn: v.intersect([
        ChannelArnSchema,
        v.pipe(v.any(), v.description('Channel ARN for the stream.')),
      ]),
      health: v.intersect([
        StreamHealthSchema,
        v.pipe(v.any(), v.description('The stream’s health.')),
      ]),
      playbackUrl: v.intersect([
        PlaybackURLSchema,
        v.pipe(
          v.any(),
          v.description(
            'URL of the master playlist, required by the video player to play the HLS stream.',
          ),
        ),
      ]),
      startTime: v.intersect([
        StreamStartTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Time of the stream’s start. This is an ISO 8601 timestamp; <i>note that this is returned as a string</i>.',
          ),
        ),
      ]),
      state: v.intersect([
        StreamStateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The stream’s state. Do not rely on the <code>OFFLINE</code> state, as the API may not return it; instead, a "NotBroadcasting" error will indicate that the stream is not live.',
          ),
        ),
      ]),
      streamId: v.intersect([
        StreamIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Unique identifier for a live or previously live stream in the specified channel.',
          ),
        ),
      ]),
      viewerCount: v.intersect([
        StreamViewerCountSchema,
        v.pipe(
          v.any(),
          v.description(
            'A count of concurrent views of the stream. Typically, a new view appears in <code>viewerCount</code> within 15 seconds of when video playback starts and a view is removed from <code>viewerCount</code> within 1 minute of when video playback ends. A value of -1 indicates that the request timed out; in this case, retry.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Specifies a live video stream that has been ingested and distributed.'),
)

export type StreamSchema = v.InferOutput<typeof StreamSchema>

export const GetStreamResponseSchema = v.partial(
  v.object({ stream: v.intersect([StreamSchema, v.pipe(v.any(), v.description('<p/>'))]) }),
)

export type GetStreamResponseSchema = v.InferOutput<typeof GetStreamResponseSchema>

export const ChannelNotBroadcastingSchema = v.any()

export type ChannelNotBroadcastingSchema = v.InferOutput<typeof ChannelNotBroadcastingSchema>

export const GetStreamKeyResponseSchema = v.partial(
  v.object({
    streamKey: v.intersect([
      StreamKeySchema,
      v.pipe(v.any(), v.description('<zonbook></zonbook><xhtml></xhtml>')),
    ]),
  }),
)

export type GetStreamKeyResponseSchema = v.InferOutput<typeof GetStreamKeyResponseSchema>

export const TimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type TimeSchema = v.InferOutput<typeof TimeSchema>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type IntegerSchema = v.InferOutput<typeof IntegerSchema>

export const StringSchema = v.string()

export type StringSchema = v.InferOutput<typeof StringSchema>

export const AudioConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      channels: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('Number of audio channels.')),
      ]),
      codec: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Codec used for the audio encoding.')),
      ]),
      sampleRate: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('Number of audio samples recorded per second.')),
      ]),
      targetBitrate: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The expected ingest bitrate (bits per second). This is configured in the encoder.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Object specifying a stream’s audio configuration, as set up by the broadcaster (usually in an encoder). This is part of the <a>IngestConfiguration</a> object and used for monitoring stream health.',
  ),
)

export type AudioConfigurationSchema = v.InferOutput<typeof AudioConfigurationSchema>

export const VideoConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      avcLevel: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates the degree of required decoder performance for a profile. Normally this is set automatically by the encoder. For details, see the H.264 specification.',
          ),
        ),
      ]),
      avcProfile: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates to the decoder the requirements for decoding the stream. For definitions of the valid values, see the H.264 specification.',
          ),
        ),
      ]),
      codec: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Codec used for the video encoding.')),
      ]),
      encoder: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Software or hardware used to encode the video.')),
      ]),
      targetBitrate: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The expected ingest bitrate (bits per second). This is configured in the encoder.',
          ),
        ),
      ]),
      targetFramerate: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The expected ingest framerate. This is configured in the encoder.'),
        ),
      ]),
      videoHeight: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('Video-resolution height in pixels.')),
      ]),
      videoWidth: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('Video-resolution width in pixels.')),
      ]),
    }),
  ),
  v.description(
    'Object specifying a stream’s video configuration, as set up by the broadcaster (usually in an encoder). This is part of the <a>IngestConfiguration</a> object and used for monitoring stream health.',
  ),
)

export type VideoConfigurationSchema = v.InferOutput<typeof VideoConfigurationSchema>

export const IngestConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      audio: v.intersect([
        AudioConfigurationSchema,
        v.pipe(v.any(), v.description('Encoder settings for audio.')),
      ]),
      video: v.intersect([
        VideoConfigurationSchema,
        v.pipe(v.any(), v.description('Encoder settings for video.')),
      ]),
    }),
  ),
  v.description(
    'Object specifying the ingest configuration set up by the broadcaster, usually in an encoder.',
  ),
)

export type IngestConfigurationSchema = v.InferOutput<typeof IngestConfigurationSchema>

export const StreamEventSchema = v.pipe(
  v.partial(
    v.object({
      eventTime: v.intersect([
        TimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Time when the event occurred. This is an ISO 8601 timestamp; <i>note that this is returned as a string</i>.',
          ),
        ),
      ]),
      name: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Name that identifies the stream event within a <code>type</code>.'),
        ),
      ]),
      type: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Logical group for certain events.')),
      ]),
    }),
  ),
  v.description(
    'Object specifying a stream’s events. For a list of events, see <a href="https://docs.aws.amazon.com/ivs/latest/userguide/eventbridge.html">Using Amazon EventBridge with Amazon IVS</a>.',
  ),
)

export type StreamEventSchema = v.InferOutput<typeof StreamEventSchema>

export const StreamEventsSchema = v.pipe(
  v.array(StreamEventSchema),
  v.minLength(0),
  v.maxLength(500),
)

export type StreamEventsSchema = v.InferOutput<typeof StreamEventsSchema>

export const StreamSessionSchema = v.pipe(
  v.partial(
    v.object({
      channel: v.intersect([
        ChannelSchema,
        v.pipe(v.any(), v.description('The properties of the channel at the time of going live.')),
      ]),
      endTime: v.intersect([
        TimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Time when the channel went offline. This is an ISO 8601 timestamp; <i>note that this is returned as a string</i>. For live streams, this is <code>NULL</code>.',
          ),
        ),
      ]),
      ingestConfiguration: v.intersect([
        IngestConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The properties of the incoming RTMP stream for the stream.'),
        ),
      ]),
      recordingConfiguration: v.intersect([
        RecordingConfigurationSchema,
        v.pipe(v.any(), v.description('The properties of recording the live stream.')),
      ]),
      startTime: v.intersect([
        TimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Time when the channel went live. This is an ISO 8601 timestamp; <i>note that this is returned as a string</i>.',
          ),
        ),
      ]),
      streamId: v.intersect([
        StreamIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Unique identifier for a live or previously live stream in the specified channel.',
          ),
        ),
      ]),
      truncatedEvents: v.intersect([
        StreamEventsSchema,
        v.pipe(
          v.any(),
          v.description(
            'List of Amazon IVS events that the stream encountered. The list is sorted by most recent events and contains up to 500 events. For Amazon IVS events, see <a href="https://docs.aws.amazon.com/ivs/latest/userguide/eventbridge.html">Using Amazon EventBridge with Amazon IVS</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Object that captures the Amazon IVS configuration that the customer provisioned, the ingest configurations that the broadcaster used, and the most recent Amazon IVS stream events it encountered.',
  ),
)

export type StreamSessionSchema = v.InferOutput<typeof StreamSessionSchema>

export const GetStreamSessionResponseSchema = v.partial(
  v.object({
    streamSession: v.intersect([
      StreamSessionSchema,
      v.pipe(v.any(), v.description('List of stream details.')),
    ]),
  }),
)

export type GetStreamSessionResponseSchema = v.InferOutput<typeof GetStreamSessionResponseSchema>

export const ImportPlaybackKeyPairResponseSchema = v.partial(
  v.object({
    keyPair: v.intersect([PlaybackKeyPairSchema, v.pipe(v.any(), v.description('<p/>'))]),
  }),
)

export type ImportPlaybackKeyPairResponseSchema = v.InferOutput<
  typeof ImportPlaybackKeyPairResponseSchema
>

export const ChannelSummarySchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([ChannelArnSchema, v.pipe(v.any(), v.description('Channel ARN.'))]),
      authorized: v.intersect([
        IsAuthorizedSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether the channel is private (enabled for playback authorization). Default: <code>false</code>.',
          ),
        ),
      ]),
      insecureIngest: v.intersect([
        InsecureIngestSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether the channel allows insecure RTMP ingest. Default: <code>false</code>.',
          ),
        ),
      ]),
      latencyMode: v.intersect([
        ChannelLatencyModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Channel latency mode. Use <code>NORMAL</code> to broadcast and deliver live video up to Full HD. Use <code>LOW</code> for near-real-time interaction with viewers. Default: <code>LOW</code>. (Note: In the Amazon IVS console, <code>LOW</code> and <code>NORMAL</code> correspond to Ultra-low and Standard, respectively.)',
          ),
        ),
      ]),
      name: v.intersect([ChannelNameSchema, v.pipe(v.any(), v.description('Channel name.'))]),
      recordingConfigurationArn: v.intersect([
        ChannelRecordingConfigurationArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'Recording-configuration ARN. A value other than an empty string indicates that recording is enabled. Default: "" (empty string, recording is disabled).',
          ),
        ),
      ]),
      tags: v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Tags attached to the resource. Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Summary information about a channel.'),
)

export type ChannelSummarySchema = v.InferOutput<typeof ChannelSummarySchema>

export const ChannelListSchema = v.array(ChannelSummarySchema)

export type ChannelListSchema = v.InferOutput<typeof ChannelListSchema>

export const PaginationTokenSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9+\/=_-]*$/),
  v.minCodePoints(0),
  v.maxCodePoints(1024),
)

export type PaginationTokenSchema = v.InferOutput<typeof PaginationTokenSchema>

export const ListChannelsResponseSchema = v.object({
  channels: v.intersect([
    ChannelListSchema,
    v.pipe(v.any(), v.description('List of the matching channels.')),
  ]),
  nextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If there are more channels than <code>maxResults</code>, use <code>nextToken</code> in the request to get the next set.',
        ),
      ),
    ]),
  ),
})

export type ListChannelsResponseSchema = v.InferOutput<typeof ListChannelsResponseSchema>

export const PlaybackKeyPairSummarySchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([PlaybackKeyPairArnSchema, v.pipe(v.any(), v.description('Key-pair ARN.'))]),
      name: v.intersect([
        PlaybackKeyPairNameSchema,
        v.pipe(
          v.any(),
          v.description('Playback-key-pair name. The value does not need to be unique.'),
        ),
      ]),
      tags: v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Tags attached to the resource. Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Summary information about a playback key pair.'),
)

export type PlaybackKeyPairSummarySchema = v.InferOutput<typeof PlaybackKeyPairSummarySchema>

export const PlaybackKeyPairListSchema = v.array(PlaybackKeyPairSummarySchema)

export type PlaybackKeyPairListSchema = v.InferOutput<typeof PlaybackKeyPairListSchema>

export const ListPlaybackKeyPairsResponseSchema = v.object({
  keyPairs: v.intersect([
    PlaybackKeyPairListSchema,
    v.pipe(v.any(), v.description('List of key pairs.')),
  ]),
  nextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If there are more key pairs than <code>maxResults</code>, use <code>nextToken</code> in the request to get the next set.',
        ),
      ),
    ]),
  ),
})

export type ListPlaybackKeyPairsResponseSchema = v.InferOutput<
  typeof ListPlaybackKeyPairsResponseSchema
>

export const RecordingConfigurationSummarySchema = v.pipe(
  v.object({
    arn: v.intersect([
      RecordingConfigurationArnSchema,
      v.pipe(v.any(), v.description('Recording-configuration ARN.')),
    ]),
    destinationConfiguration: v.intersect([
      DestinationConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'A complex type that contains information about where recorded video will be stored.',
        ),
      ),
    ]),
    name: v.optional(
      v.intersect([
        RecordingConfigurationNameSchema,
        v.pipe(
          v.any(),
          v.description('Recording-configuration name. The value does not need to be unique.'),
        ),
      ]),
    ),
    state: v.intersect([
      RecordingConfigurationStateSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates the current state of the recording configuration. When the state is <code>ACTIVE</code>, the configuration is ready for recording a channel stream.',
        ),
      ),
    ]),
    tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Tags attached to the resource. Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Summary information about a RecordingConfiguration.'),
)

export type RecordingConfigurationSummarySchema = v.InferOutput<
  typeof RecordingConfigurationSummarySchema
>

export const RecordingConfigurationListSchema = v.array(RecordingConfigurationSummarySchema)

export type RecordingConfigurationListSchema = v.InferOutput<
  typeof RecordingConfigurationListSchema
>

export const ListRecordingConfigurationsResponseSchema = v.object({
  nextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If there are more recording configurations than <code>maxResults</code>, use <code>nextToken</code> in the request to get the next set.',
        ),
      ),
    ]),
  ),
  recordingConfigurations: v.intersect([
    RecordingConfigurationListSchema,
    v.pipe(v.any(), v.description('List of the matching recording configurations.')),
  ]),
})

export type ListRecordingConfigurationsResponseSchema = v.InferOutput<
  typeof ListRecordingConfigurationsResponseSchema
>

export const StreamKeySummarySchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([StreamKeyArnSchema, v.pipe(v.any(), v.description('Stream-key ARN.'))]),
      channelArn: v.intersect([
        ChannelArnSchema,
        v.pipe(v.any(), v.description('Channel ARN for the stream.')),
      ]),
      tags: v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Tags attached to the resource. Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Summary information about a stream key.'),
)

export type StreamKeySummarySchema = v.InferOutput<typeof StreamKeySummarySchema>

export const StreamKeyListSchema = v.array(StreamKeySummarySchema)

export type StreamKeyListSchema = v.InferOutput<typeof StreamKeyListSchema>

export const ListStreamKeysResponseSchema = v.object({
  nextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If there are more stream keys than <code>maxResults</code>, use <code>nextToken</code> in the request to get the next set.',
        ),
      ),
    ]),
  ),
  streamKeys: v.intersect([
    StreamKeyListSchema,
    v.pipe(v.any(), v.description('List of stream keys.')),
  ]),
})

export type ListStreamKeysResponseSchema = v.InferOutput<typeof ListStreamKeysResponseSchema>

export const BooleanSchema = v.boolean()

export type BooleanSchema = v.InferOutput<typeof BooleanSchema>

export const StreamSessionSummarySchema = v.pipe(
  v.partial(
    v.object({
      endTime: v.intersect([
        TimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Time when the channel went offline. This is an ISO 8601 timestamp; <i>note that this is returned as a string</i>. For live streams, this is <code>NULL</code>.',
          ),
        ),
      ]),
      hasErrorEvent: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('If <code>true</code>, this stream encountered a quota breach or failure.'),
        ),
      ]),
      startTime: v.intersect([
        TimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Time when the channel went live. This is an ISO 8601 timestamp; <i>note that this is returned as a string</i>.',
          ),
        ),
      ]),
      streamId: v.intersect([
        StreamIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Unique identifier for a live or previously live stream in the specified channel.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Summary information about a stream session.'),
)

export type StreamSessionSummarySchema = v.InferOutput<typeof StreamSessionSummarySchema>

export const StreamSessionListSchema = v.array(StreamSessionSummarySchema)

export type StreamSessionListSchema = v.InferOutput<typeof StreamSessionListSchema>

export const ListStreamSessionsResponseSchema = v.object({
  nextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If there are more streams than <code>maxResults</code>, use <code>nextToken</code> in the request to get the next set.',
        ),
      ),
    ]),
  ),
  streamSessions: v.intersect([
    StreamSessionListSchema,
    v.pipe(v.any(), v.description('List of stream sessions.')),
  ]),
})

export type ListStreamSessionsResponseSchema = v.InferOutput<
  typeof ListStreamSessionsResponseSchema
>

export const StreamSummarySchema = v.pipe(
  v.partial(
    v.object({
      channelArn: v.intersect([
        ChannelArnSchema,
        v.pipe(v.any(), v.description('Channel ARN for the stream.')),
      ]),
      health: v.intersect([
        StreamHealthSchema,
        v.pipe(v.any(), v.description('The stream’s health.')),
      ]),
      startTime: v.intersect([
        StreamStartTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Time of the stream’s start. This is an ISO 8601 timestamp; <i>note that this is returned as a string</i>. ',
          ),
        ),
      ]),
      state: v.intersect([
        StreamStateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The stream’s state. Do not rely on the <code>OFFLINE</code> state, as the API may not return it; instead, a "NotBroadcasting" error will indicate that the stream is not live.',
          ),
        ),
      ]),
      streamId: v.intersect([
        StreamIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Unique identifier for a live or previously live stream in the specified channel.',
          ),
        ),
      ]),
      viewerCount: v.intersect([
        StreamViewerCountSchema,
        v.pipe(
          v.any(),
          v.description(
            'A count of concurrent views of the stream. Typically, a new view appears in <code>viewerCount</code> within 15 seconds of when video playback starts and a view is removed from <code>viewerCount</code> within 1 minute of when video playback ends. A value of -1 indicates that the request timed out; in this case, retry.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Summary information about a stream.'),
)

export type StreamSummarySchema = v.InferOutput<typeof StreamSummarySchema>

export const StreamListSchema = v.array(StreamSummarySchema)

export type StreamListSchema = v.InferOutput<typeof StreamListSchema>

export const ListStreamsResponseSchema = v.object({
  nextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If there are more streams than <code>maxResults</code>, use <code>nextToken</code> in the request to get the next set.',
        ),
      ),
    ]),
  ),
  streams: v.intersect([StreamListSchema, v.pipe(v.any(), v.description('List of streams.'))]),
})

export type ListStreamsResponseSchema = v.InferOutput<typeof ListStreamsResponseSchema>

export const ListTagsForResourceResponseSchema = v.object({
  tags: v.intersect([
    TagsSchema,
    v.pipe(
      v.any(),
      v.description(
        'Tags attached to the resource. Array of maps, each of the form <code>string:string (key:value)</code>.',
      ),
    ),
  ]),
})

export type ListTagsForResourceResponseSchema = v.InferOutput<
  typeof ListTagsForResourceResponseSchema
>

export const ThrottlingExceptionSchema = v.any()

export type ThrottlingExceptionSchema = v.InferOutput<typeof ThrottlingExceptionSchema>

export const StopStreamResponseSchema = v.partial(v.object({}))

export type StopStreamResponseSchema = v.InferOutput<typeof StopStreamResponseSchema>

export const StreamUnavailableSchema = v.any()

export type StreamUnavailableSchema = v.InferOutput<typeof StreamUnavailableSchema>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponseSchema = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponseSchema = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type TagKeySchema = v.InferOutput<typeof TagKeySchema>

export const UpdateChannelResponseSchema = v.partial(v.object({ channel: ChannelSchema }))

export type UpdateChannelResponseSchema = v.InferOutput<typeof UpdateChannelResponseSchema>

export const ChannelArnListSchema = v.pipe(
  v.array(ChannelArnSchema),
  v.minLength(1),
  v.maxLength(50),
)

export type ChannelArnListSchema = v.InferOutput<typeof ChannelArnListSchema>

export const BatchGetChannelRequestSchema = v.object({
  arns: v.intersect([
    ChannelArnListSchema,
    v.pipe(v.any(), v.description('Array of ARNs, one per channel.')),
  ]),
})

export type BatchGetChannelRequestSchema = v.InferOutput<typeof BatchGetChannelRequestSchema>

export const StreamKeyArnListSchema = v.pipe(
  v.array(StreamKeyArnSchema),
  v.minLength(1),
  v.maxLength(50),
)

export type StreamKeyArnListSchema = v.InferOutput<typeof StreamKeyArnListSchema>

export const BatchGetStreamKeyRequestSchema = v.object({
  arns: v.intersect([
    StreamKeyArnListSchema,
    v.pipe(v.any(), v.description('Array of ARNs, one per stream key.')),
  ]),
})

export type BatchGetStreamKeyRequestSchema = v.InferOutput<typeof BatchGetStreamKeyRequestSchema>

export const CreateChannelRequestSchema = v.partial(
  v.object({
    authorized: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Whether the channel is private (enabled for playback authorization). Default: <code>false</code>.',
        ),
      ),
    ]),
    insecureIngest: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Whether the channel allows insecure RTMP ingest. Default: <code>false</code>.',
        ),
      ),
    ]),
    latencyMode: v.intersect([
      ChannelLatencyModeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Channel latency mode. Use <code>NORMAL</code> to broadcast and deliver live video up to Full HD. Use <code>LOW</code> for near-real-time interaction with viewers. (Note: In the Amazon IVS console, <code>LOW</code> and <code>NORMAL</code> correspond to Ultra-low and Standard, respectively.) Default: <code>LOW</code>.',
        ),
      ),
    ]),
    name: v.intersect([ChannelNameSchema, v.pipe(v.any(), v.description('Channel name.'))]),
    recordingConfigurationArn: v.intersect([
      ChannelRecordingConfigurationArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'Recording-configuration ARN. Default: "" (empty string, recording is disabled).',
        ),
      ),
    ]),
    tags: v.intersect([
      TagsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
        ),
      ),
    ]),
    type: v.intersect([
      ChannelTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Channel type, which determines the allowable resolution and bitrate. <i>If you exceed the allowable resolution or bitrate, the stream probably will disconnect immediately.</i> Default: <code>STANDARD</code>. Valid values:</p> <ul> <li> <p> <code>STANDARD</code>: Video is transcoded: multiple qualities are generated from the original input, to automatically give viewers the best experience for their devices and network conditions. Transcoding allows higher playback quality across a range of download speeds. Resolution can be up to 1080p and bitrate can be up to 8.5 Mbps. Audio is transcoded only for renditions 360p and below; above that, audio is passed through. This is the default.</p> </li> <li> <p> <code>BASIC</code>: Video is transmuxed: Amazon IVS delivers the original input to viewers. The viewer’s video-quality choice is limited to the original input. Resolution can be up to 1080p and bitrate can be up to 1.5 Mbps for 480p and up to 3.5 Mbps for resolutions between 480p and 1080p.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
)

export type CreateChannelRequestSchema = v.InferOutput<typeof CreateChannelRequestSchema>

export const CreateRecordingConfigurationRequestSchema = v.object({
  destinationConfiguration: v.intersect([
    DestinationConfigurationSchema,
    v.pipe(
      v.any(),
      v.description(
        'A complex type that contains a destination configuration for where recorded video will be stored.',
      ),
    ),
  ]),
  name: v.optional(
    v.intersect([
      RecordingConfigurationNameSchema,
      v.pipe(
        v.any(),
        v.description('Recording-configuration name. The value does not need to be unique.'),
      ),
    ]),
  ),
  recordingReconnectWindowSeconds: v.optional(
    v.intersect([
      RecordingReconnectWindowSecondsSchema,
      v.pipe(
        v.any(),
        v.description(
          'If a broadcast disconnects and then reconnects within the specified interval, the multiple streams will be considered a single broadcast and merged together. Default: 0.',
        ),
      ),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
        ),
      ),
    ]),
  ),
  thumbnailConfiguration: v.optional(
    v.intersect([
      ThumbnailConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'A complex type that allows you to enable/disable the recording of thumbnails for a live session and modify the interval at which thumbnails are generated for the live session.',
        ),
      ),
    ]),
  ),
})

export type CreateRecordingConfigurationRequestSchema = v.InferOutput<
  typeof CreateRecordingConfigurationRequestSchema
>

export const CreateStreamKeyRequestSchema = v.object({
  channelArn: v.intersect([
    ChannelArnSchema,
    v.pipe(v.any(), v.description('ARN of the channel for which to create the stream key.')),
  ]),
  tags: v.optional(
    v.intersect([
      TagsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
        ),
      ),
    ]),
  ),
})

export type CreateStreamKeyRequestSchema = v.InferOutput<typeof CreateStreamKeyRequestSchema>

export const DeleteChannelRequestSchema = v.object({
  arn: v.intersect([
    ChannelArnSchema,
    v.pipe(v.any(), v.description('ARN of the channel to be deleted.')),
  ]),
})

export type DeleteChannelRequestSchema = v.InferOutput<typeof DeleteChannelRequestSchema>

export const DeletePlaybackKeyPairRequestSchema = v.object({
  arn: v.intersect([
    PlaybackKeyPairArnSchema,
    v.pipe(v.any(), v.description('ARN of the key pair to be deleted.')),
  ]),
})

export type DeletePlaybackKeyPairRequestSchema = v.InferOutput<
  typeof DeletePlaybackKeyPairRequestSchema
>

export const DeleteRecordingConfigurationRequestSchema = v.object({
  arn: v.intersect([
    RecordingConfigurationArnSchema,
    v.pipe(v.any(), v.description('ARN of the recording configuration to be deleted.')),
  ]),
})

export type DeleteRecordingConfigurationRequestSchema = v.InferOutput<
  typeof DeleteRecordingConfigurationRequestSchema
>

export const DeleteStreamKeyRequestSchema = v.object({
  arn: v.intersect([
    StreamKeyArnSchema,
    v.pipe(v.any(), v.description('ARN of the stream key to be deleted.')),
  ]),
})

export type DeleteStreamKeyRequestSchema = v.InferOutput<typeof DeleteStreamKeyRequestSchema>

export const GetChannelRequestSchema = v.object({
  arn: v.intersect([
    ChannelArnSchema,
    v.pipe(
      v.any(),
      v.description('ARN of the channel for which the configuration is to be retrieved.'),
    ),
  ]),
})

export type GetChannelRequestSchema = v.InferOutput<typeof GetChannelRequestSchema>

export const GetPlaybackKeyPairRequestSchema = v.object({
  arn: v.intersect([
    PlaybackKeyPairArnSchema,
    v.pipe(v.any(), v.description('ARN of the key pair to be returned.')),
  ]),
})

export type GetPlaybackKeyPairRequestSchema = v.InferOutput<typeof GetPlaybackKeyPairRequestSchema>

export const GetRecordingConfigurationRequestSchema = v.object({
  arn: v.intersect([
    RecordingConfigurationArnSchema,
    v.pipe(v.any(), v.description('ARN of the recording configuration to be retrieved.')),
  ]),
})

export type GetRecordingConfigurationRequestSchema = v.InferOutput<
  typeof GetRecordingConfigurationRequestSchema
>

export const GetStreamKeyRequestSchema = v.object({
  arn: v.intersect([
    StreamKeyArnSchema,
    v.pipe(v.any(), v.description('ARN for the stream key to be retrieved.')),
  ]),
})

export type GetStreamKeyRequestSchema = v.InferOutput<typeof GetStreamKeyRequestSchema>

export const GetStreamRequestSchema = v.object({
  channelArn: v.intersect([
    ChannelArnSchema,
    v.pipe(v.any(), v.description('Channel ARN for stream to be accessed.')),
  ]),
})

export type GetStreamRequestSchema = v.InferOutput<typeof GetStreamRequestSchema>

export const GetStreamSessionRequestSchema = v.object({
  channelArn: v.intersect([
    ChannelArnSchema,
    v.pipe(v.any(), v.description('ARN of the channel resource')),
  ]),
  streamId: v.optional(
    v.intersect([
      StreamIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'Unique identifier for a live or previously live stream in the specified channel. If no <code>streamId</code> is provided, this returns the most recent stream session for the channel, if it exists.',
        ),
      ),
    ]),
  ),
})

export type GetStreamSessionRequestSchema = v.InferOutput<typeof GetStreamSessionRequestSchema>

export const PlaybackPublicKeyMaterialSchema = v.string()

export type PlaybackPublicKeyMaterialSchema = v.InferOutput<typeof PlaybackPublicKeyMaterialSchema>

export const ImportPlaybackKeyPairRequestSchema = v.object({
  name: v.optional(
    v.intersect([
      PlaybackKeyPairNameSchema,
      v.pipe(
        v.any(),
        v.description('Playback-key-pair name. The value does not need to be unique.'),
      ),
    ]),
  ),
  publicKeyMaterial: v.intersect([
    PlaybackPublicKeyMaterialSchema,
    v.pipe(v.any(), v.description('The public portion of a customer-generated key pair.')),
  ]),
  tags: v.optional(
    v.intersect([
      TagsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Any tags provided with the request are added to the playback key pair tags. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
        ),
      ),
    ]),
  ),
})

export type ImportPlaybackKeyPairRequestSchema = v.InferOutput<
  typeof ImportPlaybackKeyPairRequestSchema
>

export const MaxChannelResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type MaxChannelResultsSchema = v.InferOutput<typeof MaxChannelResultsSchema>

export const ListChannelsRequestSchema = v.partial(
  v.object({
    filterByName: v.intersect([
      ChannelNameSchema,
      v.pipe(v.any(), v.description('Filters the channel list to match the specified name.')),
    ]),
    filterByRecordingConfigurationArn: v.intersect([
      ChannelRecordingConfigurationArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'Filters the channel list to match the specified recording-configuration ARN.',
        ),
      ),
    ]),
    maxResults: v.intersect([
      MaxChannelResultsSchema,
      v.pipe(v.any(), v.description('Maximum number of channels to return. Default: 100.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The first channel to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
        ),
      ),
    ]),
  }),
)

export type ListChannelsRequestSchema = v.InferOutput<typeof ListChannelsRequestSchema>

export const MaxPlaybackKeyPairResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type MaxPlaybackKeyPairResultsSchema = v.InferOutput<typeof MaxPlaybackKeyPairResultsSchema>

export const ListPlaybackKeyPairsRequestSchema = v.partial(
  v.object({
    maxResults: v.intersect([
      MaxPlaybackKeyPairResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Maximum number of key pairs to return. Default: your service quota or 100, whichever is smaller.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The first key pair to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
        ),
      ),
    ]),
  }),
)

export type ListPlaybackKeyPairsRequestSchema = v.InferOutput<
  typeof ListPlaybackKeyPairsRequestSchema
>

export const MaxRecordingConfigurationResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type MaxRecordingConfigurationResultsSchema = v.InferOutput<
  typeof MaxRecordingConfigurationResultsSchema
>

export const ListRecordingConfigurationsRequestSchema = v.partial(
  v.object({
    maxResults: v.intersect([
      MaxRecordingConfigurationResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Maximum number of recording configurations to return. Default: your service quota or 100, whichever is smaller. ',
        ),
      ),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The first recording configuration to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
        ),
      ),
    ]),
  }),
)

export type ListRecordingConfigurationsRequestSchema = v.InferOutput<
  typeof ListRecordingConfigurationsRequestSchema
>

export const MaxStreamKeyResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(50),
)

export type MaxStreamKeyResultsSchema = v.InferOutput<typeof MaxStreamKeyResultsSchema>

export const ListStreamKeysRequestSchema = v.object({
  channelArn: v.intersect([
    ChannelArnSchema,
    v.pipe(v.any(), v.description('Channel ARN used to filter the list.')),
  ]),
  maxResults: v.optional(
    v.intersect([
      MaxStreamKeyResultsSchema,
      v.pipe(v.any(), v.description('Maximum number of streamKeys to return. Default: 1.')),
    ]),
  ),
  nextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The first stream key to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
        ),
      ),
    ]),
  ),
})

export type ListStreamKeysRequestSchema = v.InferOutput<typeof ListStreamKeysRequestSchema>

export const MaxStreamResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type MaxStreamResultsSchema = v.InferOutput<typeof MaxStreamResultsSchema>

export const ListStreamSessionsRequestSchema = v.object({
  channelArn: v.intersect([
    ChannelArnSchema,
    v.pipe(v.any(), v.description('Channel ARN used to filter the list.')),
  ]),
  maxResults: v.optional(
    v.intersect([
      MaxStreamResultsSchema,
      v.pipe(v.any(), v.description('Maximum number of streams to return. Default: 100.')),
    ]),
  ),
  nextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The first stream to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
        ),
      ),
    ]),
  ),
})

export type ListStreamSessionsRequestSchema = v.InferOutput<typeof ListStreamSessionsRequestSchema>

export const StreamFiltersSchema = v.pipe(
  v.partial(
    v.object({
      health: v.intersect([
        StreamHealthSchema,
        v.pipe(v.any(), v.description('The stream’s health.')),
      ]),
    }),
  ),
  v.description('Object specifying the stream attribute on which to filter.'),
)

export type StreamFiltersSchema = v.InferOutput<typeof StreamFiltersSchema>

export const ListStreamsRequestSchema = v.partial(
  v.object({
    filterBy: v.intersect([
      StreamFiltersSchema,
      v.pipe(v.any(), v.description('Filters the stream list to match the specified criterion.')),
    ]),
    maxResults: v.intersect([
      MaxStreamResultsSchema,
      v.pipe(v.any(), v.description('Maximum number of streams to return. Default: 100.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The first stream to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
        ),
      ),
    ]),
  }),
)

export type ListStreamsRequestSchema = v.InferOutput<typeof ListStreamsRequestSchema>

export const ListTagsForResourceRequestSchema = v.partial(v.object({}))

export type ListTagsForResourceRequestSchema = v.InferOutput<
  typeof ListTagsForResourceRequestSchema
>

export const StreamMetadataSchema = v.pipe(v.string(), v.minCodePoints(1))

export type StreamMetadataSchema = v.InferOutput<typeof StreamMetadataSchema>

export const PutMetadataRequestSchema = v.object({
  channelArn: v.intersect([
    ChannelArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'ARN of the channel into which metadata is inserted. This channel must have an active stream.',
      ),
    ),
  ]),
  metadata: v.intersect([
    StreamMetadataSchema,
    v.pipe(
      v.any(),
      v.description('Metadata to insert into the stream. Maximum: 1 KB per request.'),
    ),
  ]),
})

export type PutMetadataRequestSchema = v.InferOutput<typeof PutMetadataRequestSchema>

export const StopStreamRequestSchema = v.object({
  channelArn: v.intersect([
    ChannelArnSchema,
    v.pipe(v.any(), v.description('ARN of the channel for which the stream is to be stopped.')),
  ]),
})

export type StopStreamRequestSchema = v.InferOutput<typeof StopStreamRequestSchema>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(50))

export type TagKeyListSchema = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.object({
  tags: v.intersect([
    TagsSchema,
    v.pipe(
      v.any(),
      v.description(
        'Array of tags to be added or updated. Array of maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
      ),
    ),
  ]),
})

export type TagResourceRequestSchema = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.partial(v.object({}))

export type UntagResourceRequestSchema = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateChannelRequestSchema = v.object({
  arn: v.intersect([
    ChannelArnSchema,
    v.pipe(v.any(), v.description('ARN of the channel to be updated.')),
  ]),
  authorized: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description('Whether the channel is private (enabled for playback authorization).'),
      ),
    ]),
  ),
  insecureIngest: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Whether the channel allows insecure RTMP ingest. Default: <code>false</code>.',
        ),
      ),
    ]),
  ),
  latencyMode: v.optional(
    v.intersect([
      ChannelLatencyModeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Channel latency mode. Use <code>NORMAL</code> to broadcast and deliver live video up to Full HD. Use <code>LOW</code> for near-real-time interaction with viewers. (Note: In the Amazon IVS console, <code>LOW</code> and <code>NORMAL</code> correspond to Ultra-low and Standard, respectively.)',
        ),
      ),
    ]),
  ),
  name: v.optional(
    v.intersect([ChannelNameSchema, v.pipe(v.any(), v.description('Channel name.'))]),
  ),
  recordingConfigurationArn: v.optional(
    v.intersect([
      ChannelRecordingConfigurationArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'Recording-configuration ARN. If this is set to an empty string, recording is disabled. A value other than an empty string indicates that recording is enabled',
        ),
      ),
    ]),
  ),
  type: v.optional(
    v.intersect([
      ChannelTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Channel type, which determines the allowable resolution and bitrate. <i>If you exceed the allowable resolution or bitrate, the stream probably will disconnect immediately</i>. Valid values:</p> <ul> <li> <p> <code>STANDARD</code>: Video is transcoded: multiple qualities are generated from the original input, to automatically give viewers the best experience for their devices and network conditions. Transcoding allows higher playback quality across a range of download speeds. Resolution can be up to 1080p and bitrate can be up to 8.5 Mbps. Audio is transcoded only for renditions 360p and below; above that, audio is passed through. This is the default.</p> </li> <li> <p> <code>BASIC</code>: Video is transmuxed: Amazon IVS delivers the original input to viewers. The viewer’s video-quality choice is limited to the original input. Resolution can be up to 1080p and bitrate can be up to 1.5 Mbps for 480p and up to 3.5 Mbps for resolutions between 480p and 1080p.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
})

export type UpdateChannelRequestSchema = v.InferOutput<typeof UpdateChannelRequestSchema>
