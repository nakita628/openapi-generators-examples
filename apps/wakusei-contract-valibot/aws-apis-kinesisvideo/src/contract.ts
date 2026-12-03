import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  ChannelNameSchema,
  ChannelRoleSchema,
  ComparisonOperatorSchema,
  ConfigurationStatusSchema,
  CreateSignalingChannelOutputSchema,
  CreateStreamOutputSchema,
  DeleteSignalingChannelOutputSchema,
  DeleteStreamOutputSchema,
  DeletionConfigSchema,
  DescribeEdgeConfigurationOutputSchema,
  DescribeImageGenerationConfigurationOutputSchema,
  DescribeMappedResourceConfigurationOutputSchema,
  DescribeMediaStorageConfigurationOutputSchema,
  DescribeNotificationConfigurationOutputSchema,
  DescribeSignalingChannelOutputSchema,
  DescribeStreamOutputSchema,
  FormatConfigSchema,
  FormatSchema,
  GetDataEndpointOutputSchema,
  GetSignalingChannelEndpointOutputSchema,
  HeightPixelsSchema,
  HubDeviceArnSchema,
  ImageGenerationDestinationConfigSchema,
  ImageSelectorTypeSchema,
  ListOfProtocolsSchema,
  ListSignalingChannelsOutputSchema,
  ListStreamsOutputSchema,
  ListTagsForResourceOutputSchema,
  ListTagsForStreamOutputSchema,
  MediaStorageConfigurationStatusSchema,
  MessageTtlSecondsSchema,
  NotificationDestinationConfigSchema,
  RecorderConfigSchema,
  ResourceARNSchema,
  SamplingIntervalSchema,
  StartEdgeConfigurationUpdateOutputSchema,
  StreamNameSchema,
  TagKeySchema,
  TagResourceOutputSchema,
  TagSchema,
  TagStreamOutputSchema,
  TagValueSchema,
  UntagResourceOutputSchema,
  UntagStreamOutputSchema,
  UpdateDataRetentionOutputSchema,
  UpdateImageGenerationConfigurationOutputSchema,
  UpdateMediaStorageConfigurationOutputSchema,
  UpdateNotificationConfigurationOutputSchema,
  UpdateSignalingChannelOutputSchema,
  UpdateStreamOutputSchema,
  UploaderConfigSchema,
  WidthPixelsSchema,
} from './components'

export const contract = {
  postCreateSignalingChannel: oc
    .route({
      method: 'POST',
      path: '/createSignalingChannel',
      description:
        '<p>Creates a signaling channel. </p> <p> <code>CreateSignalingChannel</code> is an asynchronous operation.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ChannelName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.-]+/), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description(
            'A name for the signaling channel that you are creating. It must be unique for each Amazon Web Services account and Amazon Web Services Region.',
          ),
        ),
        ChannelType: v.optional(
          v.pipe(
            v.picklist(['SINGLE_MASTER', 'FULL_MESH']),
            v.description(
              'A type of the signaling channel that you are creating. Currently, <code>SINGLE_MASTER</code> is the only supported channel type. ',
            ),
          ),
        ),
        SingleMasterConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                MessageTtlSeconds: v.intersect([
                  MessageTtlSecondsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The period of time a signaling channel retains undelivered messages before they are discarded.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'A structure that contains the configuration for the <code>SINGLE_MASTER</code> channel type.',
            ),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(50)),
            v.description(
              'A set of tags (key-value pairs) that you want to associate with this channel.',
            ),
          ),
        ),
      }),
    )
    .output(CreateSignalingChannelOutputSchema),
  postCreateStream: oc
    .route({
      method: 'POST',
      path: '/createStream',
      description:
        '<p>Creates a new Kinesis video stream. </p> <p>When you create a new stream, Kinesis Video Streams assigns it a version number. When you change the stream\'s metadata, Kinesis Video Streams updates the version. </p> <p> <code>CreateStream</code> is an asynchronous operation.</p> <p>For information about how the service works, see <a href="https://docs.aws.amazon.com/kinesisvideostreams/latest/dg/how-it-works.html">How it Works</a>. </p> <p>You must have permissions for the <code>KinesisVideo:CreateStream</code> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DeviceName: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9_.-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(128),
            ),
            v.description(
              '<p>The name of the device that is writing to the stream. </p> <note> <p>In the current implementation, Kinesis Video Streams does not use this name.</p> </note>',
            ),
          ),
        ),
        StreamName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.-]+/), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description(
            '<p>A name for the stream that you are creating.</p> <p>The stream name is an identifier for the stream, and must be unique for each account and region.</p>',
          ),
        ),
        MediaType: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[\w\-\.\+]+\/[\w\-\.\+]+(,[\w\-\.\+]+\/[\w\-\.\+]+)*/),
              v.minCodePoints(1),
              v.maxCodePoints(128),
            ),
            v.description(
              '<p>The media type of the stream. Consumers of the stream can use this information when processing the stream. For more information about media types, see <a href="http://www.iana.org/assignments/media-types/media-types.xhtml">Media Types</a>. If you choose to specify the <code>MediaType</code>, see <a href="https://tools.ietf.org/html/rfc6838#section-4.2">Naming Requirements</a> for guidelines.</p> <p>Example valid values include "video/h264" and "video/h264,audio/aac".</p> <p>This parameter is optional; the default value is <code>null</code> (or empty in JSON).</p>',
            ),
          ),
        ),
        KmsKeyId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.+/), v.minCodePoints(1), v.maxCodePoints(2048)),
            v.description(
              '<p>The ID of the Key Management Service (KMS) key that you want Kinesis Video Streams to use to encrypt stream data.</p> <p>If no key ID is specified, the default, Kinesis Video-managed key (<code>aws/kinesisvideo</code>) is used.</p> <p> For more information, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_DescribeKey.html#API_DescribeKey_RequestParameters">DescribeKey</a>. </p>',
            ),
          ),
        ),
        DataRetentionInHours: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description(
              '<p>The number of hours that you want to retain the data in the stream. Kinesis Video Streams retains the data in a data store that is associated with the stream.</p> <p>The default value is 0, indicating that the stream does not persist data.</p> <p>When the <code>DataRetentionInHours</code> value is 0, consumers can still consume the fragments that remain in the service host buffer, which has a retention time limit of 5 minutes and a retention memory limit of 200 MB. Fragments are removed from the buffer when either limit is reached.</p>',
            ),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'A list of tags to associate with the specified stream. Each tag is a key-value pair (the value is optional).',
            ),
          ),
        ),
      }),
    )
    .output(CreateStreamOutputSchema),
  postDeleteSignalingChannel: oc
    .route({
      method: 'POST',
      path: '/deleteSignalingChannel',
      description:
        "Deletes a specified signaling channel. <code>DeleteSignalingChannel</code> is an asynchronous operation. If you don't specify the channel's current version, the most recent version is deleted.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        ChannelARN: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/),
            v.minCodePoints(1),
            v.maxCodePoints(1024),
          ),
          v.description(
            'The Amazon Resource Name (ARN) of the signaling channel that you want to delete.',
          ),
        ),
        CurrentVersion: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[a-zA-Z0-9]+/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description(
              'The current version of the signaling channel that you want to delete. You can obtain the current version by invoking the <code>DescribeSignalingChannel</code> or <code>ListSignalingChannels</code> API operations.',
            ),
          ),
        ),
      }),
    )
    .output(DeleteSignalingChannelOutputSchema),
  postDeleteStream: oc
    .route({
      method: 'POST',
      path: '/deleteStream',
      description:
        '<p>Deletes a Kinesis video stream and the data contained in the stream. </p> <p>This method marks the stream for deletion, and makes the data in the stream inaccessible immediately.</p> <p> </p> <p> To ensure that you have the latest version of the stream before deleting it, you can specify the stream version. Kinesis Video Streams assigns a version to each stream. When you update a stream, Kinesis Video Streams assigns a new version number. To get the latest stream version, use the <code>DescribeStream</code> API. </p> <p>This operation requires permission for the <code>KinesisVideo:DeleteStream</code> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        StreamARN: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/),
            v.minCodePoints(1),
            v.maxCodePoints(1024),
          ),
          v.description('The Amazon Resource Name (ARN) of the stream that you want to delete. '),
        ),
        CurrentVersion: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[a-zA-Z0-9]+/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description(
              '<p>Optional: The version of the stream that you want to delete. </p> <p>Specify the version as a safeguard to ensure that your are deleting the correct stream. To get the stream version, use the <code>DescribeStream</code> API.</p> <p>If not specified, only the <code>CreationTime</code> is checked before deleting the stream.</p>',
            ),
          ),
        ),
      }),
    )
    .output(DeleteStreamOutputSchema),
  postDescribeEdgeConfiguration: oc
    .route({
      method: 'POST',
      path: '/describeEdgeConfiguration',
      description:
        'Describes a stream’s edge configuration that was set using the <code>StartEdgeConfigurationUpdate</code> API. Use this API to get the status of the configuration if the configuration is in sync with the Edge Agent.',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          StreamName: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9_.-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(256),
            ),
            v.description(
              'The name of the stream whose edge configuration you want to update. Specify either the <code>StreamName</code> or the <code>StreamARN</code>. ',
            ),
          ),
          StreamARN: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/,
              ),
              v.minCodePoints(1),
              v.maxCodePoints(1024),
            ),
            v.description(
              'The Amazon Resource Name (ARN) of the stream. Specify either the <code>StreamName</code>or the <code>StreamARN</code>.',
            ),
          ),
        }),
      ),
    )
    .output(DescribeEdgeConfigurationOutputSchema),
  postDescribeImageGenerationConfiguration: oc
    .route({
      method: 'POST',
      path: '/describeImageGenerationConfiguration',
      description:
        'Gets the <code>ImageGenerationConfiguration</code> for a given Kinesis video stream.',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          StreamName: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9_.-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(256),
            ),
            v.description(
              'The name of the stream from which to retrieve the image generation configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>. ',
            ),
          ),
          StreamARN: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/,
              ),
              v.minCodePoints(1),
              v.maxCodePoints(1024),
            ),
            v.description(
              'The Amazon Resource Name (ARN) of the Kinesis video stream from which to retrieve the image generation configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
            ),
          ),
        }),
      ),
    )
    .output(DescribeImageGenerationConfigurationOutputSchema),
  postDescribeMappedResourceConfiguration: oc
    .route({
      method: 'POST',
      path: '/describeMappedResourceConfiguration',
      description:
        '<p>Returns the most current information about the stream. Either streamName or streamARN should be provided in the input.</p> <p>Returns the most current information about the stream. The <code>streamName</code> or <code>streamARN</code> should be provided in the input.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        StreamName: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9_.-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(256),
            ),
            v.description('The name of the stream.'),
          ),
        ),
        StreamARN: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/,
              ),
              v.minCodePoints(1),
              v.maxCodePoints(1024),
            ),
            v.description('The Amazon Resource Name (ARN) of the stream.'),
          ),
        ),
      }),
    )
    .output(DescribeMappedResourceConfigurationOutputSchema),
  postDescribeMediaStorageConfiguration: oc
    .route({
      method: 'POST',
      path: '/describeMediaStorageConfiguration',
      description:
        'Returns the most current information about the channel. Specify the <code>ChannelName</code> or <code>ChannelARN</code> in the input.',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          ChannelName: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9_.-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(256),
            ),
            v.description('The name of the channel.'),
          ),
          ChannelARN: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/,
              ),
              v.minCodePoints(1),
              v.maxCodePoints(1024),
            ),
            v.description('The Amazon Resource Name (ARN) of the channel.'),
          ),
        }),
      ),
    )
    .output(DescribeMediaStorageConfigurationOutputSchema),
  postDescribeNotificationConfiguration: oc
    .route({
      method: 'POST',
      path: '/describeNotificationConfiguration',
      description:
        'Gets the <code>NotificationConfiguration</code> for a given Kinesis video stream.',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          StreamName: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9_.-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(256),
            ),
            v.description(
              'The name of the stream from which to retrieve the notification configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
            ),
          ),
          StreamARN: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/,
              ),
              v.minCodePoints(1),
              v.maxCodePoints(1024),
            ),
            v.description(
              'The Amazon Resource Name (ARN) of the Kinesis video stream from where you want to retrieve the notification configuration. You must specify either the <code>StreamName</code> or the StreamARN.',
            ),
          ),
        }),
      ),
    )
    .output(DescribeNotificationConfigurationOutputSchema),
  postDescribeSignalingChannel: oc
    .route({
      method: 'POST',
      path: '/describeSignalingChannel',
      description:
        'Returns the most current information about the signaling channel. You must specify either the name or the Amazon Resource Name (ARN) of the channel that you want to describe.',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          ChannelName: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9_.-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(256),
            ),
            v.description('The name of the signaling channel that you want to describe.'),
          ),
          ChannelARN: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/,
              ),
              v.minCodePoints(1),
              v.maxCodePoints(1024),
            ),
            v.description('The ARN of the signaling channel that you want to describe.'),
          ),
        }),
      ),
    )
    .output(DescribeSignalingChannelOutputSchema),
  postDescribeStream: oc
    .route({
      method: 'POST',
      path: '/describeStream',
      description:
        'Returns the most current information about the specified stream. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>. ',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          StreamName: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9_.-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(256),
            ),
            v.description('The name of the stream.'),
          ),
          StreamARN: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/,
              ),
              v.minCodePoints(1),
              v.maxCodePoints(1024),
            ),
            v.description('The Amazon Resource Name (ARN) of the stream.'),
          ),
        }),
      ),
    )
    .output(DescribeStreamOutputSchema),
  postGetDataEndpoint: oc
    .route({
      method: 'POST',
      path: '/getDataEndpoint',
      description:
        '<p>Gets an endpoint for a specified stream for either reading or writing. Use this endpoint in your application to read from the specified stream (using the <code>GetMedia</code> or <code>GetMediaForFragmentList</code> operations) or write to it (using the <code>PutMedia</code> operation). </p> <note> <p>The returned endpoint does not have the API name appended. The client needs to add the API name to the returned endpoint.</p> </note> <p>In the request, specify the stream either by <code>StreamName</code> or <code>StreamARN</code>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        StreamName: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9_.-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(256),
            ),
            v.description(
              'The name of the stream that you want to get the endpoint for. You must specify either this parameter or a <code>StreamARN</code> in the request.',
            ),
          ),
        ),
        StreamARN: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/,
              ),
              v.minCodePoints(1),
              v.maxCodePoints(1024),
            ),
            v.description(
              'The Amazon Resource Name (ARN) of the stream that you want to get the endpoint for. You must specify either this parameter or a <code>StreamName</code> in the request. ',
            ),
          ),
        ),
        APIName: v.pipe(
          v.picklist([
            'PUT_MEDIA',
            'GET_MEDIA',
            'LIST_FRAGMENTS',
            'GET_MEDIA_FOR_FRAGMENT_LIST',
            'GET_HLS_STREAMING_SESSION_URL',
            'GET_DASH_STREAMING_SESSION_URL',
            'GET_CLIP',
            'GET_IMAGES',
          ]),
          v.description('The name of the API action for which to get an endpoint.'),
        ),
      }),
    )
    .output(GetDataEndpointOutputSchema),
  postGetSignalingChannelEndpoint: oc
    .route({
      method: 'POST',
      path: '/getSignalingChannelEndpoint',
      description:
        '<p>Provides an endpoint for the specified signaling channel to send and receive messages. This API uses the <code>SingleMasterChannelEndpointConfiguration</code> input parameter, which consists of the <code>Protocols</code> and <code>Role</code> properties.</p> <p> <code>Protocols</code> is used to determine the communication mechanism. For example, if you specify <code>WSS</code> as the protocol, this API produces a secure websocket endpoint. If you specify <code>HTTPS</code> as the protocol, this API generates an HTTPS endpoint. </p> <p> <code>Role</code> determines the messaging permissions. A <code>MASTER</code> role results in this API generating an endpoint that a client can use to communicate with any of the viewers on the channel. A <code>VIEWER</code> role results in this API generating an endpoint that a client can use to communicate only with a <code>MASTER</code>. </p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ChannelARN: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/),
            v.minCodePoints(1),
            v.maxCodePoints(1024),
          ),
          v.description(
            'The Amazon Resource Name (ARN) of the signalling channel for which you want to get an endpoint.',
          ),
        ),
        SingleMasterChannelEndpointConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Protocols: v.intersect([
                  ListOfProtocolsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'This property is used to determine the nature of communication over this <code>SINGLE_MASTER</code> signaling channel. If <code>WSS</code> is specified, this API returns a websocket endpoint. If <code>HTTPS</code> is specified, this API returns an <code>HTTPS</code> endpoint.',
                    ),
                  ),
                ]),
                Role: v.intersect([
                  ChannelRoleSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'This property is used to determine messaging permissions in this <code>SINGLE_MASTER</code> signaling channel. If <code>MASTER</code> is specified, this API returns an endpoint that a client can use to receive offers from and send answers to any of the viewers on this signaling channel. If <code>VIEWER</code> is specified, this API returns an endpoint that a client can use only to send offers to another <code>MASTER</code> client on this signaling channel. ',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'An object that contains the endpoint configuration for the <code>SINGLE_MASTER</code> channel type. ',
            ),
          ),
        ),
      }),
    )
    .output(GetSignalingChannelEndpointOutputSchema),
  postListSignalingChannels: oc
    .route({
      method: 'POST',
      path: '/listSignalingChannels',
      description:
        'Returns an array of <code>ChannelInfo</code> objects. Each object describes a signaling channel. To retrieve only those channels that satisfy a specific condition, you can specify a <code>ChannelNameCondition</code>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ChannelNameCondition: v.optional(
          v.pipe(
            v.partial(
              v.object({
                ComparisonOperator: v.intersect([
                  ComparisonOperatorSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A comparison operator. Currently, you can only specify the <code>BEGINS_WITH</code> operator, which finds signaling channels whose names begin with a given prefix.',
                    ),
                  ),
                ]),
                ComparisonValue: v.intersect([
                  ChannelNameSchema,
                  v.pipe(v.any(), v.description('A value to compare.')),
                ]),
              }),
            ),
            v.description(
              'An optional input parameter for the <code>ListSignalingChannels</code> API. When this parameter is specified while invoking <code>ListSignalingChannels</code>, the API returns only the channels that satisfy a condition specified in <code>ChannelNameCondition</code>.',
            ),
          ),
        ),
      }),
    )
    .output(ListSignalingChannelsOutputSchema),
  postListStreams: oc
    .route({
      method: 'POST',
      path: '/listStreams',
      description:
        'Returns an array of <code>StreamInfo</code> objects. Each object describes a stream. To retrieve only streams that satisfy a specific condition, you can specify a <code>StreamNameCondition</code>. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        StreamNameCondition: v.optional(
          v.pipe(
            v.partial(
              v.object({
                ComparisonOperator: v.intersect([
                  ComparisonOperatorSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A comparison operator. Currently, you can specify only the <code>BEGINS_WITH</code> operator, which finds streams whose names start with a given prefix.',
                    ),
                  ),
                ]),
                ComparisonValue: v.intersect([
                  StreamNameSchema,
                  v.pipe(v.any(), v.description('A value to compare.')),
                ]),
              }),
            ),
            v.description(
              'Specifies the condition that streams must satisfy to be returned when you list streams (see the <code>ListStreams</code> API). A condition has a comparison operation and a value. Currently, you can specify only the <code>BEGINS_WITH</code> operator, which finds streams whose names start with a given prefix. ',
            ),
          ),
        ),
      }),
    )
    .output(ListStreamsOutputSchema),
  postListTagsForResource: oc
    .route({
      method: 'POST',
      path: '/ListTagsForResource',
      description: 'Returns a list of tags associated with the specified signaling channel.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        NextToken: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9+\/=]*/),
              v.minCodePoints(0),
              v.maxCodePoints(512),
            ),
            v.description(
              'If you specify this parameter and the result of a <code>ListTagsForResource</code> call is truncated, the response includes a token that you can use in the next request to fetch the next batch of tags. ',
            ),
          ),
        ),
        ResourceARN: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/),
            v.minCodePoints(1),
            v.maxCodePoints(1024),
          ),
          v.description(
            'The Amazon Resource Name (ARN) of the signaling channel for which you want to list tags.',
          ),
        ),
      }),
    )
    .output(ListTagsForResourceOutputSchema),
  postListTagsForStream: oc
    .route({
      method: 'POST',
      path: '/listTagsForStream',
      description:
        '<p>Returns a list of tags associated with the specified stream.</p> <p>In the request, you must specify either the <code>StreamName</code> or the <code>StreamARN</code>. </p>',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          NextToken: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9+\/=]*/),
              v.minCodePoints(0),
              v.maxCodePoints(512),
            ),
            v.description(
              'If you specify this parameter and the result of a <code>ListTagsForStream</code> call is truncated, the response includes a token that you can use in the next request to fetch the next batch of tags.',
            ),
          ),
          StreamARN: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/,
              ),
              v.minCodePoints(1),
              v.maxCodePoints(1024),
            ),
            v.description(
              'The Amazon Resource Name (ARN) of the stream that you want to list tags for.',
            ),
          ),
          StreamName: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9_.-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(256),
            ),
            v.description('The name of the stream that you want to list tags for.'),
          ),
        }),
      ),
    )
    .output(ListTagsForStreamOutputSchema),
  postStartEdgeConfigurationUpdate: oc
    .route({
      method: 'POST',
      path: '/startEdgeConfigurationUpdate',
      description:
        '<p>An asynchronous API that updates a stream’s existing edge configuration. The Kinesis Video Stream will sync the stream’s edge configuration with the Edge Agent IoT Greengrass component that runs on an IoT Hub Device, setup at your premise. The time to sync can vary and depends on the connectivity of the Hub Device. The <code>SyncStatus</code> will be updated as the edge configuration is acknowledged, and synced with the Edge Agent. </p> <p>If this API is invoked for the first time, a new edge configuration will be created for the stream, and the sync status will be set to <code>SYNCING</code>. You will have to wait for the sync status to reach a terminal state such as: <code>IN_SYNC</code>, or <code>SYNC_FAILED</code>, before using this API again. If you invoke this API during the syncing process, a <code>ResourceInUseException</code> will be thrown. The connectivity of the stream’s edge configuration and the Edge Agent will be retried for 15 minutes. After 15 minutes, the status will transition into the <code>SYNC_FAILED</code> state.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        StreamName: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9_.-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(256),
            ),
            v.description(
              'The name of the stream whose edge configuration you want to update. Specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
            ),
          ),
        ),
        StreamARN: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/,
              ),
              v.minCodePoints(1),
              v.maxCodePoints(1024),
            ),
            v.description(
              ' The Amazon Resource Name (ARN) of the stream. Specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
            ),
          ),
        ),
        EdgeConfig: v.pipe(
          v.partial(
            v.object({
              HubDeviceArn: v.intersect([
                HubDeviceArnSchema,
                v.pipe(
                  v.any(),
                  v.description('The "<b>Internet of Things (IoT) Thing</b>" Arn of the stream.'),
                ),
              ]),
              RecorderConfig: v.intersect([
                RecorderConfigSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The recorder configuration consists of the local <code>MediaSourceConfig</code> details, that are used as credentials to access the local media files streamed on the camera. ',
                  ),
                ),
              ]),
              UploaderConfig: v.intersect([
                UploaderConfigSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The uploader configuration contains the <code>ScheduleExpression</code> details that are used to schedule upload jobs for the recorded media files from the Edge Agent to a Kinesis Video Stream.',
                  ),
                ),
              ]),
              DeletionConfig: v.intersect([
                DeletionConfigSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The deletion configuration is made up of the retention time (<code>EdgeRetentionInHours</code>) and local size configuration (<code>LocalSizeConfig</code>) details that are used to make the deletion.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            "A description of the stream's edge configuration that will be used to sync with the Edge Agent IoT Greengrass component. The Edge Agent component will run on an IoT Hub Device setup at your premise.",
          ),
        ),
      }),
    )
    .output(StartEdgeConfigurationUpdateOutputSchema),
  postTagResource: oc
    .route({
      method: 'POST',
      path: '/TagResource',
      description:
        'Adds one or more tags to a signaling channel. A <i>tag</i> is a key-value pair (the value is optional) that you can define and assign to Amazon Web Services resources. If you specify a tag that already exists, the tag value is replaced with the value that you specify in the request. For more information, see <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html">Using Cost Allocation Tags</a> in the <i>Billing and Cost Management and Cost Management User Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ResourceARN: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/),
            v.minCodePoints(1),
            v.maxCodePoints(1024),
          ),
          v.description(
            'The Amazon Resource Name (ARN) of the signaling channel to which you want to add tags.',
          ),
        ),
        Tags: v.pipe(
          v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(50)),
          v.description(
            'A list of tags to associate with the specified signaling channel. Each tag is a key-value pair.',
          ),
        ),
      }),
    )
    .output(TagResourceOutputSchema),
  postTagStream: oc
    .route({
      method: 'POST',
      path: '/tagStream',
      description:
        '<p>Adds one or more tags to a stream. A <i>tag</i> is a key-value pair (the value is optional) that you can define and assign to Amazon Web Services resources. If you specify a tag that already exists, the tag value is replaced with the value that you specify in the request. For more information, see <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html">Using Cost Allocation Tags</a> in the <i>Billing and Cost Management and Cost Management User Guide</i>. </p> <p>You must provide either the <code>StreamName</code> or the <code>StreamARN</code>.</p> <p>This operation requires permission for the <code>KinesisVideo:TagStream</code> action.</p> <p>A Kinesis video stream can support up to 50 tags.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        StreamARN: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/,
              ),
              v.minCodePoints(1),
              v.maxCodePoints(1024),
            ),
            v.description(
              'The Amazon Resource Name (ARN) of the resource that you want to add the tag or tags to.',
            ),
          ),
        ),
        StreamName: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9_.-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(256),
            ),
            v.description('The name of the stream that you want to add the tag or tags to.'),
          ),
        ),
        Tags: v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(
            'A list of tags to associate with the specified stream. Each tag is a key-value pair (the value is optional).',
          ),
        ),
      }),
    )
    .output(TagStreamOutputSchema),
  postUntagResource: oc
    .route({
      method: 'POST',
      path: '/UntagResource',
      description:
        "Removes one or more tags from a signaling channel. In the request, specify only a tag key or keys; don't specify the value. If you specify a tag key that does not exist, it's ignored.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        ResourceARN: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/),
            v.minCodePoints(1),
            v.maxCodePoints(1024),
          ),
          v.description(
            'The Amazon Resource Name (ARN) of the signaling channel from which you want to remove tags.',
          ),
        ),
        TagKeyList: v.pipe(
          v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(50)),
          v.description('A list of the keys of the tags that you want to remove.'),
        ),
      }),
    )
    .output(UntagResourceOutputSchema),
  postUntagStream: oc
    .route({
      method: 'POST',
      path: '/untagStream',
      description:
        "<p>Removes one or more tags from a stream. In the request, specify only a tag key or keys; don't specify the value. If you specify a tag key that does not exist, it's ignored.</p> <p>In the request, you must provide the <code>StreamName</code> or <code>StreamARN</code>.</p>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        StreamARN: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/,
              ),
              v.minCodePoints(1),
              v.maxCodePoints(1024),
            ),
            v.description(
              'The Amazon Resource Name (ARN) of the stream that you want to remove tags from.',
            ),
          ),
        ),
        StreamName: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9_.-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(256),
            ),
            v.description('The name of the stream that you want to remove tags from.'),
          ),
        ),
        TagKeyList: v.pipe(
          v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(50)),
          v.description('A list of the keys of the tags that you want to remove.'),
        ),
      }),
    )
    .output(UntagStreamOutputSchema),
  postUpdateDataRetention: oc
    .route({
      method: 'POST',
      path: '/updateDataRetention',
      description:
        "<p> Increases or decreases the stream's data retention period by the value that you specify. To indicate whether you want to increase or decrease the data retention period, specify the <code>Operation</code> parameter in the request body. In the request, you must specify either the <code>StreamName</code> or the <code>StreamARN</code>. </p> <note> <p>The retention period that you specify replaces the current value.</p> </note> <p>This operation requires permission for the <code>KinesisVideo:UpdateDataRetention</code> action.</p> <p>Changing the data retention period affects the data in the stream as follows:</p> <ul> <li> <p>If the data retention period is increased, existing data is retained for the new retention period. For example, if the data retention period is increased from one hour to seven hours, all existing data is retained for seven hours.</p> </li> <li> <p>If the data retention period is decreased, existing data is retained for the new retention period. For example, if the data retention period is decreased from seven hours to one hour, all existing data is retained for one hour, and any data older than one hour is deleted immediately.</p> </li> </ul>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        StreamName: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9_.-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(256),
            ),
            v.description('The name of the stream whose retention period you want to change.'),
          ),
        ),
        StreamARN: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/,
              ),
              v.minCodePoints(1),
              v.maxCodePoints(1024),
            ),
            v.description(
              'The Amazon Resource Name (ARN) of the stream whose retention period you want to change.',
            ),
          ),
        ),
        CurrentVersion: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9]+/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            'The version of the stream whose retention period you want to change. To get the version, call either the <code>DescribeStream</code> or the <code>ListStreams</code> API.',
          ),
        ),
        Operation: v.pipe(
          v.picklist(['INCREASE_DATA_RETENTION', 'DECREASE_DATA_RETENTION']),
          v.description('Indicates whether you want to increase or decrease the retention period.'),
        ),
        DataRetentionChangeInHours: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'The retention period, in hours. The value you specify replaces the current value. The maximum value for this parameter is 87600 (ten years).',
          ),
        ),
      }),
    )
    .output(UpdateDataRetentionOutputSchema),
  postUpdateImageGenerationConfiguration: oc
    .route({
      method: 'POST',
      path: '/updateImageGenerationConfiguration',
      description:
        'Updates the <code>StreamInfo</code> and <code>ImageProcessingConfiguration</code> fields.',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          StreamName: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9_.-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(256),
            ),
            v.description(
              'The name of the stream from which to update the image generation configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
            ),
          ),
          StreamARN: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/,
              ),
              v.minCodePoints(1),
              v.maxCodePoints(1024),
            ),
            v.description(
              'The Amazon Resource Name (ARN) of the Kinesis video stream from where you want to update the image generation configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
            ),
          ),
          ImageGenerationConfiguration: v.pipe(
            v.partial(
              v.object({
                Status: v.intersect([
                  ConfigurationStatusSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Indicates whether the <code>ContinuousImageGenerationConfigurations</code> API is enabled or disabled.',
                    ),
                  ),
                ]),
                ImageSelectorType: v.intersect([
                  ImageSelectorTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The origin of the Server or Producer timestamps to use to generate the images.',
                    ),
                  ),
                ]),
                DestinationConfig: v.intersect([
                  ImageGenerationDestinationConfigSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The structure that contains the information required to deliver images to a customer.',
                    ),
                  ),
                ]),
                SamplingInterval: v.intersect([
                  SamplingIntervalSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The time interval in milliseconds (ms) at which the images need to be generated from the stream. The minimum value that can be provided is 33 ms, because a camera that generates content at 30 FPS would create a frame every 33.3 ms. If the timestamp range is less than the sampling interval, the Image from the <code>StartTimestamp</code> will be returned if available. ',
                    ),
                  ),
                ]),
                Format: v.intersect([
                  FormatSchema,
                  v.pipe(v.any(), v.description('The accepted image format.')),
                ]),
                FormatConfig: v.intersect([
                  FormatConfigSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The list of a key-value pair structure that contains extra parameters that can be applied when the image is generated. The <code>FormatConfig</code> key is the <code>JPEGQuality</code>, which indicates the JPEG quality key to be used to generate the image. The <code>FormatConfig</code> value accepts ints from 1 to 100. If the value is 1, the image will be generated with less quality and the best compression. If the value is 100, the image will be generated with the best quality and less compression. If no value is provided, the default value of the <code>JPEGQuality</code> key will be set to 80.',
                    ),
                  ),
                ]),
                WidthPixels: v.intersect([
                  WidthPixelsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The width of the output image that is used in conjunction with the <code>HeightPixels</code> parameter. When both <code>WidthPixels</code> and <code>HeightPixels</code> parameters are provided, the image will be stretched to fit the specified aspect ratio. If only the <code>WidthPixels</code> parameter is provided, its original aspect ratio will be used to calculate the <code>HeightPixels</code> ratio. If neither parameter is provided, the original image size will be returned.',
                    ),
                  ),
                ]),
                HeightPixels: v.intersect([
                  HeightPixelsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The height of the output image that is used in conjunction with the <code>WidthPixels</code> parameter. When both <code>HeightPixels</code> and <code>WidthPixels</code> parameters are provided, the image will be stretched to fit the specified aspect ratio. If only the <code>HeightPixels</code> parameter is provided, its original aspect ratio will be used to calculate the <code>WidthPixels</code> ratio. If neither parameter is provided, the original image size will be returned.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'The structure that contains the information required for the KVS images delivery. If null, the configuration will be deleted from the stream.',
            ),
          ),
        }),
      ),
    )
    .output(UpdateImageGenerationConfigurationOutputSchema),
  postUpdateMediaStorageConfiguration: oc
    .route({
      method: 'POST',
      path: '/updateMediaStorageConfiguration',
      description:
        '<p>Associates a <code>SignalingChannel</code> to a stream to store the media. There are two signaling modes that can specified :</p> <ul> <li> <p>If the <code>StorageStatus</code> is disabled, no data will be stored, and the <code>StreamARN</code> parameter will not be needed. </p> </li> <li> <p>If the <code>StorageStatus</code> is enabled, the data will be stored in the <code>StreamARN</code> provided. </p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ChannelARN: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/),
            v.minCodePoints(1),
            v.maxCodePoints(1024),
          ),
          v.description('The Amazon Resource Name (ARN) of the channel.'),
        ),
        MediaStorageConfiguration: v.pipe(
          v.partial(
            v.object({
              StreamARN: v.intersect([
                ResourceARNSchema,
                v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the stream ')),
              ]),
              Status: v.intersect([
                MediaStorageConfigurationStatusSchema,
                v.pipe(v.any(), v.description('The status of the media storage configuration.')),
              ]),
            }),
          ),
          v.description(
            'A structure that encapsulates, or contains, the media storage configuration properties.',
          ),
        ),
      }),
    )
    .output(UpdateMediaStorageConfigurationOutputSchema),
  postUpdateNotificationConfiguration: oc
    .route({
      method: 'POST',
      path: '/updateNotificationConfiguration',
      description: 'Updates the notification information for a stream.',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          StreamName: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9_.-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(256),
            ),
            v.description(
              'The name of the stream from which to update the notification configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
            ),
          ),
          StreamARN: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/,
              ),
              v.minCodePoints(1),
              v.maxCodePoints(1024),
            ),
            v.description(
              'The Amazon Resource Name (ARN) of the Kinesis video stream from where you want to update the notification configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
            ),
          ),
          NotificationConfiguration: v.pipe(
            v.partial(
              v.object({
                Status: v.intersect([
                  ConfigurationStatusSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Indicates if a notification configuration is enabled or disabled.',
                    ),
                  ),
                ]),
                DestinationConfig: v.intersect([
                  NotificationDestinationConfigSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The destination information required to deliver a notification to a customer.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'The structure that contains the notification information for the KVS images delivery. If this parameter is null, the configuration will be deleted from the stream.',
            ),
          ),
        }),
      ),
    )
    .output(UpdateNotificationConfigurationOutputSchema),
  postUpdateSignalingChannel: oc
    .route({
      method: 'POST',
      path: '/updateSignalingChannel',
      description:
        "<p>Updates the existing signaling channel. This is an asynchronous operation and takes time to complete. </p> <p>If the <code>MessageTtlSeconds</code> value is updated (either increased or reduced), it only applies to new messages sent via this channel after it's been updated. Existing messages are still expired as per the previous <code>MessageTtlSeconds</code> value.</p>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        ChannelARN: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/),
            v.minCodePoints(1),
            v.maxCodePoints(1024),
          ),
          v.description(
            'The Amazon Resource Name (ARN) of the signaling channel that you want to update.',
          ),
        ),
        CurrentVersion: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9]+/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('The current version of the signaling channel that you want to update.'),
        ),
        SingleMasterConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                MessageTtlSeconds: v.intersect([
                  MessageTtlSecondsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The period of time a signaling channel retains undelivered messages before they are discarded.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'A structure that contains the configuration for the <code>SINGLE_MASTER</code> channel type.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateSignalingChannelOutputSchema),
  postUpdateStream: oc
    .route({
      method: 'POST',
      path: '/updateStream',
      description:
        '<p>Updates stream metadata, such as the device name and media type.</p> <p>You must provide the stream name or the Amazon Resource Name (ARN) of the stream.</p> <p>To make sure that you have the latest version of the stream before updating it, you can specify the stream version. Kinesis Video Streams assigns a version to each stream. When you update a stream, Kinesis Video Streams assigns a new version number. To get the latest stream version, use the <code>DescribeStream</code> API. </p> <p> <code>UpdateStream</code> is an asynchronous operation, and takes time to complete.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        StreamName: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9_.-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(256),
            ),
            v.description(
              '<p>The name of the stream whose metadata you want to update.</p> <p>The stream name is an identifier for the stream, and must be unique for each account and region.</p>',
            ),
          ),
        ),
        StreamARN: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/,
              ),
              v.minCodePoints(1),
              v.maxCodePoints(1024),
            ),
            v.description('The ARN of the stream whose metadata you want to update.'),
          ),
        ),
        CurrentVersion: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9]+/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('The version of the stream whose metadata you want to update.'),
        ),
        DeviceName: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9_.-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(128),
            ),
            v.description(
              '<p>The name of the device that is writing to the stream. </p> <note> <p> In the current implementation, Kinesis Video Streams does not use this name. </p> </note>',
            ),
          ),
        ),
        MediaType: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[\w\-\.\+]+\/[\w\-\.\+]+(,[\w\-\.\+]+\/[\w\-\.\+]+)*/),
              v.minCodePoints(1),
              v.maxCodePoints(128),
            ),
            v.description(
              '<p>The stream\'s media type. Use <code>MediaType</code> to specify the type of content that the stream contains to the consumers of the stream. For more information about media types, see <a href="http://www.iana.org/assignments/media-types/media-types.xhtml">Media Types</a>. If you choose to specify the <code>MediaType</code>, see <a href="https://tools.ietf.org/html/rfc6838#section-4.2">Naming Requirements</a>.</p> <p>To play video on the console, you must specify the correct video type. For example, if the video in the stream is H.264, specify <code>video/h264</code> as the <code>MediaType</code>.</p>',
            ),
          ),
        ),
      }),
    )
    .output(UpdateStreamOutputSchema),
}
