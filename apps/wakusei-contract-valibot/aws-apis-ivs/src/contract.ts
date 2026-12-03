import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  BatchGetChannelResponseSchema,
  BatchGetStreamKeyResponseSchema,
  ChannelArnSchema,
  CreateChannelResponseSchema,
  CreateRecordingConfigurationResponseSchema,
  CreateStreamKeyResponseSchema,
  DeletePlaybackKeyPairResponseSchema,
  GetChannelResponseSchema,
  GetPlaybackKeyPairResponseSchema,
  GetRecordingConfigurationResponseSchema,
  GetStreamKeyResponseSchema,
  GetStreamResponseSchema,
  GetStreamSessionResponseSchema,
  ImportPlaybackKeyPairResponseSchema,
  ListChannelsResponseSchema,
  ListPlaybackKeyPairsResponseSchema,
  ListRecordingConfigurationsResponseSchema,
  ListStreamKeysResponseSchema,
  ListStreamSessionsResponseSchema,
  ListStreamsResponseSchema,
  ListTagsForResourceResponseSchema,
  RecordingModeSchema,
  S3DestinationConfigurationSchema,
  StopStreamResponseSchema,
  StreamHealthSchema,
  StreamKeyArnSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagValueSchema,
  TargetIntervalSecondsSchema,
  UntagResourceResponseSchema,
  UpdateChannelResponseSchema,
} from './components'

export const contract = {
  postBatchGetChannel: oc
    .route({
      method: 'POST',
      path: '/BatchGetChannel',
      description: 'Performs <a>GetChannel</a> on multiple ARNs simultaneously.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        arns: v.pipe(
          v.pipe(v.array(ChannelArnSchema), v.minLength(1), v.maxLength(50)),
          v.description('Array of ARNs, one per channel.'),
        ),
      }),
    )
    .output(BatchGetChannelResponseSchema),
  postBatchGetStreamKey: oc
    .route({
      method: 'POST',
      path: '/BatchGetStreamKey',
      description: 'Performs <a>GetStreamKey</a> on multiple ARNs simultaneously.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        arns: v.pipe(
          v.pipe(v.array(StreamKeyArnSchema), v.minLength(1), v.maxLength(50)),
          v.description('Array of ARNs, one per stream key.'),
        ),
      }),
    )
    .output(BatchGetStreamKeyResponseSchema),
  postCreateChannel: oc
    .route({
      method: 'POST',
      path: '/CreateChannel',
      description: 'Creates a new channel and an associated stream key to start streaming.',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          authorized: v.pipe(
            v.boolean(),
            v.description(
              'Whether the channel is private (enabled for playback authorization). Default: <code>false</code>.',
            ),
          ),
          insecureIngest: v.pipe(
            v.boolean(),
            v.description(
              'Whether the channel allows insecure RTMP ingest. Default: <code>false</code>.',
            ),
          ),
          latencyMode: v.pipe(
            v.picklist(['NORMAL', 'LOW']),
            v.description(
              'Channel latency mode. Use <code>NORMAL</code> to broadcast and deliver live video up to Full HD. Use <code>LOW</code> for near-real-time interaction with viewers. (Note: In the Amazon IVS console, <code>LOW</code> and <code>NORMAL</code> correspond to Ultra-low and Standard, respectively.) Default: <code>LOW</code>.',
            ),
          ),
          name: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9-_]*$/),
              v.minCodePoints(0),
              v.maxCodePoints(128),
            ),
            v.description('Channel name.'),
          ),
          recordingConfigurationArn: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^$|^arn:aws:ivs:[a-z0-9-]+:[0-9]+:recording-configuration\/[a-zA-Z0-9-]+$/),
              v.minCodePoints(0),
              v.maxCodePoints(128),
            ),
            v.description(
              'Recording-configuration ARN. Default: "" (empty string, recording is disabled).',
            ),
          ),
          tags: v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
            ),
          ),
          type: v.pipe(
            v.picklist(['BASIC', 'STANDARD']),
            v.description(
              '<p>Channel type, which determines the allowable resolution and bitrate. <i>If you exceed the allowable resolution or bitrate, the stream probably will disconnect immediately.</i> Default: <code>STANDARD</code>. Valid values:</p> <ul> <li> <p> <code>STANDARD</code>: Video is transcoded: multiple qualities are generated from the original input, to automatically give viewers the best experience for their devices and network conditions. Transcoding allows higher playback quality across a range of download speeds. Resolution can be up to 1080p and bitrate can be up to 8.5 Mbps. Audio is transcoded only for renditions 360p and below; above that, audio is passed through. This is the default.</p> </li> <li> <p> <code>BASIC</code>: Video is transmuxed: Amazon IVS delivers the original input to viewers. The viewer’s video-quality choice is limited to the original input. Resolution can be up to 1080p and bitrate can be up to 1.5 Mbps for 480p and up to 3.5 Mbps for resolutions between 480p and 1080p.</p> </li> </ul>',
            ),
          ),
        }),
      ),
    )
    .output(CreateChannelResponseSchema),
  postCreateRecordingConfiguration: oc
    .route({
      method: 'POST',
      path: '/CreateRecordingConfiguration',
      description:
        '<p>Creates a new recording configuration, used to enable recording to Amazon S3.</p> <p> <b>Known issue:</b> In the us-east-1 region, if you use the Amazon Web Services CLI to create a recording configuration, it returns success even if the S3 bucket is in a different region. In this case, the <code>state</code> of the recording configuration is <code>CREATE_FAILED</code> (instead of <code>ACTIVE</code>). (In other regions, the CLI correctly returns failure if the bucket is in a different region.)</p> <p> <b>Workaround:</b> Ensure that your S3 bucket is in the same region as the recording configuration. If you create a recording configuration in a different region as your S3 bucket, delete that recording configuration and create a new one with an S3 bucket from the correct region.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        destinationConfiguration: v.pipe(
          v.partial(
            v.object({
              s3: v.intersect([
                S3DestinationConfigurationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'An S3 destination configuration where recorded videos will be stored.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'A complex type that describes a location where recorded videos will be stored. Each member represents a type of destination configuration. For recording, you define one and only one type of destination configuration.',
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9-_]*$/),
              v.minCodePoints(0),
              v.maxCodePoints(128),
            ),
            v.description('Recording-configuration name. The value does not need to be unique.'),
          ),
        ),
        recordingReconnectWindowSeconds: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(300)),
            v.description(
              'If a broadcast disconnects and then reconnects within the specified interval, the multiple streams will be considered a single broadcast and merged together. Default: 0.',
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
            ),
          ),
        ),
        thumbnailConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                recordingMode: v.intersect([
                  RecordingModeSchema,
                  v.pipe(
                    v.any(),
                    v.description('Thumbnail recording mode. Default: <code>INTERVAL</code>.'),
                  ),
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
            v.description(
              'An object representing a configuration of thumbnails for recorded video.',
            ),
          ),
        ),
      }),
    )
    .output(CreateRecordingConfigurationResponseSchema),
  postCreateStreamKey: oc
    .route({
      method: 'POST',
      path: '/CreateStreamKey',
      description:
        '<p>Creates a stream key, used to initiate a stream, for the specified channel ARN.</p> <p>Note that <a>CreateChannel</a> creates a stream key. If you subsequently use CreateStreamKey on the same channel, it will fail because a stream key already exists and there is a limit of 1 stream key per channel. To reset the stream key on a channel, use <a>DeleteStreamKey</a> and then CreateStreamKey.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        channelArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
          v.description('ARN of the channel for which to create the stream key.'),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'Array of 1-50 maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
            ),
          ),
        ),
      }),
    )
    .output(CreateStreamKeyResponseSchema),
  postDeleteChannel: oc
    .route({
      method: 'POST',
      path: '/DeleteChannel',
      description:
        '<p>Deletes the specified channel and its associated stream keys.</p> <p>If you try to delete a live channel, you will get an error (409 ConflictException). To delete a channel that is live, call <a>StopStream</a>, wait for the Amazon EventBridge "Stream End" event (to verify that the stream\'s state is no longer Live), then call DeleteChannel. (See <a href="https://docs.aws.amazon.com/ivs/latest/userguide/eventbridge.html"> Using EventBridge with Amazon IVS</a>.) </p>',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        arn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
          v.description('ARN of the channel to be deleted.'),
        ),
      }),
    ),
  postDeletePlaybackKeyPair: oc
    .route({
      method: 'POST',
      path: '/DeletePlaybackKeyPair',
      description:
        'Deletes a specified authorization key pair. This invalidates future viewer tokens generated using the key pair’s <code>privateKey</code>. For more information, see <a href="https://docs.aws.amazon.com/ivs/latest/userguide/private-channels.html">Setting Up Private Channels</a> in the <i>Amazon IVS User Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        arn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:playback-key\/[a-zA-Z0-9-]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
          v.description('ARN of the key pair to be deleted.'),
        ),
      }),
    )
    .output(DeletePlaybackKeyPairResponseSchema),
  postDeleteRecordingConfiguration: oc
    .route({
      method: 'POST',
      path: '/DeleteRecordingConfiguration',
      description:
        '<p>Deletes the recording configuration for the specified ARN.</p> <p>If you try to delete a recording configuration that is associated with a channel, you will get an error (409 ConflictException). To avoid this, for all channels that reference the recording configuration, first use <a>UpdateChannel</a> to set the <code>recordingConfigurationArn</code> field to an empty string, then use DeleteRecordingConfiguration.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        arn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws:ivs:[a-z0-9-]+:[0-9]+:recording-configuration\/[a-zA-Z0-9-]+$/),
            v.minCodePoints(0),
            v.maxCodePoints(128),
          ),
          v.description('ARN of the recording configuration to be deleted.'),
        ),
      }),
    ),
  postDeleteStreamKey: oc
    .route({
      method: 'POST',
      path: '/DeleteStreamKey',
      description:
        'Deletes the stream key for the specified ARN, so it can no longer be used to stream.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        arn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:stream-key\/[a-zA-Z0-9-]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
          v.description('ARN of the stream key to be deleted.'),
        ),
      }),
    ),
  postGetChannel: oc
    .route({
      method: 'POST',
      path: '/GetChannel',
      description:
        'Gets the channel configuration for the specified channel ARN. See also <a>BatchGetChannel</a>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        arn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
          v.description('ARN of the channel for which the configuration is to be retrieved.'),
        ),
      }),
    )
    .output(GetChannelResponseSchema),
  postGetPlaybackKeyPair: oc
    .route({
      method: 'POST',
      path: '/GetPlaybackKeyPair',
      description:
        'Gets a specified playback authorization key pair and returns the <code>arn</code> and <code>fingerprint</code>. The <code>privateKey</code> held by the caller can be used to generate viewer authorization tokens, to grant viewers access to private channels. For more information, see <a href="https://docs.aws.amazon.com/ivs/latest/userguide/private-channels.html">Setting Up Private Channels</a> in the <i>Amazon IVS User Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        arn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:playback-key\/[a-zA-Z0-9-]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
          v.description('ARN of the key pair to be returned.'),
        ),
      }),
    )
    .output(GetPlaybackKeyPairResponseSchema),
  postGetRecordingConfiguration: oc
    .route({
      method: 'POST',
      path: '/GetRecordingConfiguration',
      description: 'Gets the recording configuration for the specified ARN.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        arn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws:ivs:[a-z0-9-]+:[0-9]+:recording-configuration\/[a-zA-Z0-9-]+$/),
            v.minCodePoints(0),
            v.maxCodePoints(128),
          ),
          v.description('ARN of the recording configuration to be retrieved.'),
        ),
      }),
    )
    .output(GetRecordingConfigurationResponseSchema),
  postGetStream: oc
    .route({
      method: 'POST',
      path: '/GetStream',
      description: 'Gets information about the active (live) stream on a specified channel.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        channelArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
          v.description('Channel ARN for stream to be accessed.'),
        ),
      }),
    )
    .output(GetStreamResponseSchema),
  postGetStreamKey: oc
    .route({
      method: 'POST',
      path: '/GetStreamKey',
      description: 'Gets stream-key information for a specified ARN.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        arn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:stream-key\/[a-zA-Z0-9-]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
          v.description('ARN for the stream key to be retrieved.'),
        ),
      }),
    )
    .output(GetStreamKeyResponseSchema),
  postGetStreamSession: oc
    .route({
      method: 'POST',
      path: '/GetStreamSession',
      description: 'Gets metadata on a specified stream.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        channelArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
          v.description('ARN of the channel resource'),
        ),
        streamId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^st-[a-zA-Z0-9]+$/), v.codePoints(26)),
            v.description(
              'Unique identifier for a live or previously live stream in the specified channel. If no <code>streamId</code> is provided, this returns the most recent stream session for the channel, if it exists.',
            ),
          ),
        ),
      }),
    )
    .output(GetStreamSessionResponseSchema),
  postImportPlaybackKeyPair: oc
    .route({
      method: 'POST',
      path: '/ImportPlaybackKeyPair',
      description:
        'Imports the public portion of a new key pair and returns its <code>arn</code> and <code>fingerprint</code>. The <code>privateKey</code> can then be used to generate viewer authorization tokens, to grant viewers access to private channels. For more information, see <a href="https://docs.aws.amazon.com/ivs/latest/userguide/private-channels.html">Setting Up Private Channels</a> in the <i>Amazon IVS User Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        name: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9-_]*$/),
              v.minCodePoints(0),
              v.maxCodePoints(128),
            ),
            v.description('Playback-key-pair name. The value does not need to be unique.'),
          ),
        ),
        publicKeyMaterial: v.pipe(
          v.string(),
          v.description('The public portion of a customer-generated key pair.'),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'Any tags provided with the request are added to the playback key pair tags. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
            ),
          ),
        ),
      }),
    )
    .output(ImportPlaybackKeyPairResponseSchema),
  postListChannels: oc
    .route({
      method: 'POST',
      path: '/ListChannels',
      description:
        'Gets summary information about all channels in your account, in the Amazon Web Services region where the API request is processed. This list can be filtered to match a specified name or recording-configuration ARN. Filters are mutually exclusive and cannot be used together. If you try to use both filters, you will get an error (409 ConflictException).',
      successDescription: 'Success',
    })
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        filterByName: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9-_]*$/),
              v.minCodePoints(0),
              v.maxCodePoints(128),
            ),
            v.description('Filters the channel list to match the specified name.'),
          ),
        ),
        filterByRecordingConfigurationArn: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^$|^arn:aws:ivs:[a-z0-9-]+:[0-9]+:recording-configuration\/[a-zA-Z0-9-]+$/),
              v.minCodePoints(0),
              v.maxCodePoints(128),
            ),
            v.description(
              'Filters the channel list to match the specified recording-configuration ARN.',
            ),
          ),
        ),
      }),
    )
    .output(ListChannelsResponseSchema),
  postListPlaybackKeyPairs: oc
    .route({
      method: 'POST',
      path: '/ListPlaybackKeyPairs',
      description:
        'Gets summary information about playback key pairs. For more information, see <a href="https://docs.aws.amazon.com/ivs/latest/userguide/private-channels.html">Setting Up Private Channels</a> in the <i>Amazon IVS User Guide</i>.',
      successDescription: 'Success',
    })
    .input(v.object({ maxResults: v.optional(v.string()), nextToken: v.optional(v.string()) }))
    .output(ListPlaybackKeyPairsResponseSchema),
  postListRecordingConfigurations: oc
    .route({
      method: 'POST',
      path: '/ListRecordingConfigurations',
      description:
        'Gets summary information about all recording configurations in your account, in the Amazon Web Services region where the API request is processed.',
      successDescription: 'Success',
    })
    .input(v.object({ maxResults: v.optional(v.string()), nextToken: v.optional(v.string()) }))
    .output(ListRecordingConfigurationsResponseSchema),
  postListStreamKeys: oc
    .route({
      method: 'POST',
      path: '/ListStreamKeys',
      description: 'Gets summary information about stream keys for the specified channel.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        channelArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
          v.description('Channel ARN used to filter the list.'),
        ),
      }),
    )
    .output(ListStreamKeysResponseSchema),
  postListStreamSessions: oc
    .route({
      method: 'POST',
      path: '/ListStreamSessions',
      description:
        'Gets a summary of current and previous streams for a specified channel in your account, in the AWS region where the API request is processed.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        channelArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
          v.description('Channel ARN used to filter the list.'),
        ),
      }),
    )
    .output(ListStreamSessionsResponseSchema),
  postListStreams: oc
    .route({
      method: 'POST',
      path: '/ListStreams',
      description:
        'Gets summary information about live streams in your account, in the Amazon Web Services region where the API request is processed.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        filterBy: v.optional(
          v.pipe(
            v.partial(
              v.object({
                health: v.intersect([
                  StreamHealthSchema,
                  v.pipe(v.any(), v.description('The stream’s health.')),
                ]),
              }),
            ),
            v.description('Object specifying the stream attribute on which to filter.'),
          ),
        ),
      }),
    )
    .output(ListStreamsResponseSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{resourceArn}',
      description: 'Gets information about Amazon Web Services tags for the specified ARN.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:[a-z-]\/[a-zA-Z0-9-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(ListTagsForResourceResponseSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags/{resourceArn}',
      description:
        'Adds or updates tags for the Amazon Web Services resource with the specified ARN.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:[a-z-]\/[a-zA-Z0-9-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        tags: v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(
            'Array of tags to be added or updated. Array of maps, each of the form <code>string:string (key:value)</code>. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
          ),
        ),
      }),
    )
    .output(TagResourceResponseSchema),
  postPutMetadata: oc
    .route({
      method: 'POST',
      path: '/PutMetadata',
      description:
        'Inserts metadata into the active stream of the specified channel. At most 5 requests per second per channel are allowed, each with a maximum 1 KB payload. (If 5 TPS is not sufficient for your needs, we recommend batching your data into a single PutMetadata call.) At most 155 requests per second per account are allowed. Also see <a href="https://docs.aws.amazon.com/ivs/latest/userguide/metadata.html">Embedding Metadata within a Video Stream</a> in the <i>Amazon IVS User Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        channelArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
          v.description(
            'ARN of the channel into which metadata is inserted. This channel must have an active stream.',
          ),
        ),
        metadata: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Metadata to insert into the stream. Maximum: 1 KB per request.'),
        ),
      }),
    ),
  postStopStream: oc
    .route({
      method: 'POST',
      path: '/StopStream',
      description:
        '<p>Disconnects the incoming RTMPS stream for the specified channel. Can be used in conjunction with <a>DeleteStreamKey</a> to prevent further streaming to a channel.</p> <note> <p>Many streaming client-software libraries automatically reconnect a dropped RTMPS session, so to stop the stream permanently, you may want to first revoke the <code>streamKey</code> attached to the channel.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        channelArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
          v.description('ARN of the channel for which the stream is to be stopped.'),
        ),
      }),
    )
    .output(StopStreamResponseSchema),
  deleteTagsResourceArnTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/tags/{resourceArn}#tagKeys',
      description: 'Removes tags from the resource with the specified ARN.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:[a-z-]\/[a-zA-Z0-9-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        tagKeys: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TagKeySchema),
          v.minLength(0),
          v.maxLength(50),
        ),
      }),
    )
    .output(UntagResourceResponseSchema),
  postUpdateChannel: oc
    .route({
      method: 'POST',
      path: '/UpdateChannel',
      description:
        "Updates a channel's configuration. This does not affect an ongoing stream of this channel. You must stop and restart the stream for the changes to take effect.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        arn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
          v.description('ARN of the channel to be updated.'),
        ),
        authorized: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the channel is private (enabled for playback authorization).'),
          ),
        ),
        insecureIngest: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the channel allows insecure RTMP ingest. Default: <code>false</code>.',
            ),
          ),
        ),
        latencyMode: v.optional(
          v.pipe(
            v.picklist(['NORMAL', 'LOW']),
            v.description(
              'Channel latency mode. Use <code>NORMAL</code> to broadcast and deliver live video up to Full HD. Use <code>LOW</code> for near-real-time interaction with viewers. (Note: In the Amazon IVS console, <code>LOW</code> and <code>NORMAL</code> correspond to Ultra-low and Standard, respectively.)',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9-_]*$/),
              v.minCodePoints(0),
              v.maxCodePoints(128),
            ),
            v.description('Channel name.'),
          ),
        ),
        recordingConfigurationArn: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^$|^arn:aws:ivs:[a-z0-9-]+:[0-9]+:recording-configuration\/[a-zA-Z0-9-]+$/),
              v.minCodePoints(0),
              v.maxCodePoints(128),
            ),
            v.description(
              'Recording-configuration ARN. If this is set to an empty string, recording is disabled. A value other than an empty string indicates that recording is enabled',
            ),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist(['BASIC', 'STANDARD']),
            v.description(
              '<p>Channel type, which determines the allowable resolution and bitrate. <i>If you exceed the allowable resolution or bitrate, the stream probably will disconnect immediately</i>. Valid values:</p> <ul> <li> <p> <code>STANDARD</code>: Video is transcoded: multiple qualities are generated from the original input, to automatically give viewers the best experience for their devices and network conditions. Transcoding allows higher playback quality across a range of download speeds. Resolution can be up to 1080p and bitrate can be up to 8.5 Mbps. Audio is transcoded only for renditions 360p and below; above that, audio is passed through. This is the default.</p> </li> <li> <p> <code>BASIC</code>: Video is transmuxed: Amazon IVS delivers the original input to viewers. The viewer’s video-quality choice is limited to the original input. Resolution can be up to 1080p and bitrate can be up to 1.5 Mbps for 480p and up to 3.5 Mbps for resolutions between 480p and 1080p.</p> </li> </ul>',
            ),
          ),
        ),
      }),
    )
    .output(UpdateChannelResponseSchema),
}
