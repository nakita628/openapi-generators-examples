import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AccessTypeSchema,
  AdBreakSchema,
  AdMarkerPassthroughSchema,
  ClipRangeSchema,
  ConfigureLogsForChannelResponseSchema,
  ConfigureLogsForPlaybackConfigurationResponseSchema,
  CreateChannelResponseSchema,
  CreateLiveSourceResponseSchema,
  CreatePrefetchScheduleResponseSchema,
  CreateProgramResponseSchema,
  CreateSourceLocationResponseSchema,
  CreateVodSourceResponseSchema,
  DeleteChannelPolicyResponseSchema,
  DeleteChannelResponseSchema,
  DeleteLiveSourceResponseSchema,
  DeletePlaybackConfigurationResponseSchema,
  DeletePrefetchScheduleResponseSchema,
  DeleteProgramResponseSchema,
  DeleteSourceLocationResponseSchema,
  DeleteVodSourceResponseSchema,
  DescribeChannelResponseSchema,
  DescribeLiveSourceResponseSchema,
  DescribeProgramResponseSchema,
  DescribeSourceLocationResponseSchema,
  DescribeVodSourceResponseSchema,
  GetChannelPolicyResponseSchema,
  GetChannelScheduleResponseSchema,
  GetPlaybackConfigurationResponseSchema,
  GetPrefetchScheduleResponseSchema,
  HttpPackageConfigurationSchema,
  IntegerSchema,
  ListAlertsResponseSchema,
  ListChannelsResponseSchema,
  ListLiveSourcesResponseSchema,
  ListOfAvailMatchingCriteriaSchema,
  ListPlaybackConfigurationsResponseSchema,
  ListPrefetchSchedulesResponseSchema,
  ListSourceLocationsResponseSchema,
  ListTagsForResourceResponseSchema,
  ListVodSourcesResponseSchema,
  LogTypeSchema,
  MapOfStringSchema,
  ModeSchema,
  OriginManifestTypeSchema,
  PutChannelPolicyResponseSchema,
  PutPlaybackConfigurationResponseSchema,
  RequestOutputItemSchema,
  SecretsManagerAccessTokenConfigurationSchema,
  SegmentDeliveryConfigurationSchema,
  StartChannelResponseSchema,
  StopChannelResponseSchema,
  StringSchema,
  TimestampUnixSchema,
  TransitionSchema,
  UpdateChannelResponseSchema,
  UpdateLiveSourceResponseSchema,
  UpdateProgramResponseSchema,
  UpdateProgramTransitionSchema,
  UpdateSourceLocationResponseSchema,
  UpdateVodSourceResponseSchema,
} from './components'

export const contract = {
  putConfigureLogsChannel: oc
    .route({
      method: 'PUT',
      path: '/configureLogs/channel',
      description: 'Configures Amazon CloudWatch log settings for a channel.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ChannelName: z.string().meta({ description: 'The name of the channel.' }),
        LogTypes: z.array(LogTypeSchema).meta({ description: 'The types of logs to collect.' }),
      }),
    )
    .output(ConfigureLogsForChannelResponseSchema),
  putConfigureLogsPlaybackConfiguration: oc
    .route({
      method: 'PUT',
      path: '/configureLogs/playbackConfiguration',
      description: 'Amazon CloudWatch log settings for a playback configuration.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        PercentEnabled: z
          .int()
          .meta({
            description:
              '<p>The percentage of session logs that MediaTailor sends to your Cloudwatch Logs account. For example, if your playback configuration has 1000 sessions and percentEnabled is set to <code>60</code>, MediaTailor sends logs for 600 of the sessions to CloudWatch Logs. MediaTailor decides at random which of the playback configuration sessions to send logs for. If you want to view logs for a specific session, you can use the <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/debug-log-mode.html">debug log mode</a>.</p> <p>Valid values: <code>0</code> - <code>100</code> </p>',
          }),
        PlaybackConfigurationName: z
          .string()
          .meta({ description: 'The name of the playback configuration.' }),
      }),
    )
    .output(ConfigureLogsForPlaybackConfigurationResponseSchema),
  getChannelChannelName: oc
    .route({
      method: 'GET',
      path: '/channel/{ChannelName}',
      description:
        'Describes a channel. For information about MediaTailor channels, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-channels.html">Working with channels</a> in the <i>MediaTailor User Guide</i>.',
      successDescription: 'Success',
    })
    .input(z.object({ ChannelName: z.string() }))
    .output(DescribeChannelResponseSchema),
  postChannelChannelName: oc
    .route({
      method: 'POST',
      path: '/channel/{ChannelName}',
      description:
        'Creates a channel. For information about MediaTailor channels, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-channels.html">Working with channels</a> in the <i>MediaTailor User Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ChannelName: z.string(),
        FillerSlate: z
          .object({
            SourceLocationName: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The name of the source location where the slate VOD source is stored.',
                  }),
              )
              .exactOptional(),
            VodSourceName: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The slate VOD source name. The VOD source must already exist in a source location before it can be used for slate.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Slate VOD source configuration.' })
          .exactOptional(),
        Outputs: z
          .array(RequestOutputItemSchema)
          .meta({
            description: 'An object that represents an object in the CreateChannel request.',
          }),
        PlaybackMode: z
          .enum(['LOOP', 'LINEAR'])
          .meta({
            description:
              '<p>The type of playback mode to use for this channel.</p> <p> <code>LINEAR</code> - The programs in the schedule play once back-to-back in the schedule.</p> <p> <code>LOOP</code> - The programs in the schedule play back-to-back in an endless loop. When the last program in the schedule stops playing, playback loops back to the first program in the schedule.</p>',
          }),
        tags: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              'The tags to assign to the channel. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
          })
          .exactOptional(),
        Tier: z
          .enum(['BASIC', 'STANDARD'])
          .meta({ description: 'The tier of the channel.' })
          .exactOptional(),
      }),
    )
    .output(CreateChannelResponseSchema),
  putChannelChannelName: oc
    .route({
      method: 'PUT',
      path: '/channel/{ChannelName}',
      description:
        'Updates a channel. For information about MediaTailor channels, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-channels.html">Working with channels</a> in the <i>MediaTailor User Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ChannelName: z.string(),
        FillerSlate: z
          .object({
            SourceLocationName: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The name of the source location where the slate VOD source is stored.',
                  }),
              )
              .exactOptional(),
            VodSourceName: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The slate VOD source name. The VOD source must already exist in a source location before it can be used for slate.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Slate VOD source configuration.' })
          .exactOptional(),
        Outputs: z
          .array(RequestOutputItemSchema)
          .meta({
            description: 'An object that represents an object in the CreateChannel request.',
          }),
      }),
    )
    .output(UpdateChannelResponseSchema),
  deleteChannelChannelName: oc
    .route({
      method: 'DELETE',
      path: '/channel/{ChannelName}',
      description:
        'Deletes a channel. For information about MediaTailor channels, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-channels.html">Working with channels</a> in the <i>MediaTailor User Guide</i>.',
      successDescription: 'Success',
    })
    .input(z.object({ ChannelName: z.string() }))
    .output(DeleteChannelResponseSchema),
  getSourceLocationSourceLocationNameLiveSourceLiveSourceName: oc
    .route({
      method: 'GET',
      path: '/sourceLocation/{SourceLocationName}/liveSource/{LiveSourceName}',
      description: 'The live source to describe.',
      successDescription: 'Success',
    })
    .input(z.object({ LiveSourceName: z.string(), SourceLocationName: z.string() }))
    .output(DescribeLiveSourceResponseSchema),
  postSourceLocationSourceLocationNameLiveSourceLiveSourceName: oc
    .route({
      method: 'POST',
      path: '/sourceLocation/{SourceLocationName}/liveSource/{LiveSourceName}',
      description: 'The live source configuration.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        LiveSourceName: z.string(),
        SourceLocationName: z.string(),
        HttpPackageConfigurations: z
          .array(HttpPackageConfigurationSchema)
          .meta({ description: "The VOD source's HTTP package configuration settings." }),
        tags: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              'The tags to assign to the live source. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateLiveSourceResponseSchema),
  putSourceLocationSourceLocationNameLiveSourceLiveSourceName: oc
    .route({
      method: 'PUT',
      path: '/sourceLocation/{SourceLocationName}/liveSource/{LiveSourceName}',
      description: "Updates a live source's configuration.",
      successDescription: 'Success',
    })
    .input(
      z.object({
        LiveSourceName: z.string(),
        SourceLocationName: z.string(),
        HttpPackageConfigurations: z
          .array(HttpPackageConfigurationSchema)
          .meta({ description: "The VOD source's HTTP package configuration settings." }),
      }),
    )
    .output(UpdateLiveSourceResponseSchema),
  deleteSourceLocationSourceLocationNameLiveSourceLiveSourceName: oc
    .route({
      method: 'DELETE',
      path: '/sourceLocation/{SourceLocationName}/liveSource/{LiveSourceName}',
      description: 'The live source to delete.',
      successDescription: 'Success',
    })
    .input(z.object({ LiveSourceName: z.string(), SourceLocationName: z.string() }))
    .output(DeleteLiveSourceResponseSchema),
  getPrefetchSchedulePlaybackConfigurationNameName: oc
    .route({
      method: 'GET',
      path: '/prefetchSchedule/{PlaybackConfigurationName}/{Name}',
      description:
        'Retrieves a prefetch schedule for a playback configuration. A prefetch schedule allows you to tell MediaTailor to fetch and prepare certain ads before an ad break happens. For more information about ad prefetching, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/prefetching-ads.html">Using ad prefetching</a> in the <i>MediaTailor User Guide</i>.',
      successDescription: 'Success',
    })
    .input(z.object({ Name: z.string(), PlaybackConfigurationName: z.string() }))
    .output(GetPrefetchScheduleResponseSchema),
  postPrefetchSchedulePlaybackConfigurationNameName: oc
    .route({
      method: 'POST',
      path: '/prefetchSchedule/{PlaybackConfigurationName}/{Name}',
      description:
        'Creates a prefetch schedule for a playback configuration. A prefetch schedule allows you to tell MediaTailor to fetch and prepare certain ads before an ad break happens. For more information about ad prefetching, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/prefetching-ads.html">Using ad prefetching</a> in the <i>MediaTailor User Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Name: z.string(),
        PlaybackConfigurationName: z.string(),
        Consumption: z
          .object({
            AvailMatchingCriteria: z
              .intersection(
                ListOfAvailMatchingCriteriaSchema,
                z
                  .any()
                  .meta({
                    description:
                      'If you only want MediaTailor to insert prefetched ads into avails (ad breaks) that match specific dynamic variables, such as <code>scte.event_id</code>, set the avail matching criteria.',
                  }),
              )
              .exactOptional(),
            EndTime: z
              .intersection(
                TimestampUnixSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The time when MediaTailor no longer considers the prefetched ads for use in an ad break. MediaTailor automatically deletes prefetch schedules no less than seven days after the end time. If you'd like to manually delete the prefetch schedule, you can call <code>DeletePrefetchSchedule</code>.",
                  }),
              )
              .exactOptional(),
            StartTime: z
              .intersection(
                TimestampUnixSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The time when prefetched ads are considered for use in an ad break. If you don't specify <code>StartTime</code>, the prefetched ads are available after MediaTailor retrives them from the ad decision server.",
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'A complex type that contains settings that determine how and when that MediaTailor places prefetched ads into upcoming ad breaks.',
          }),
        Retrieval: z
          .object({
            DynamicVariables: z
              .intersection(
                MapOfStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The dynamic variables to use for substitution during prefetch requests to the ad decision server (ADS).</p> <p>You initially configure <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/variables.html">dynamic variables</a> for the ADS URL when you set up your playback configuration. When you specify <code>DynamicVariables</code> for prefetch retrieval, MediaTailor includes the dynamic variables in the request to the ADS.</p>',
                  }),
              )
              .exactOptional(),
            EndTime: z
              .intersection(
                TimestampUnixSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The time when prefetch retrieval ends for the ad break. Prefetching will be attempted for manifest requests that occur at or before this time.',
                  }),
              )
              .exactOptional(),
            StartTime: z
              .intersection(
                TimestampUnixSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The time when prefetch retrievals can start for this break. Ad prefetching will be attempted for manifest requests that occur at or after this time. Defaults to the current time. If not specified, the prefetch retrieval starts as soon as possible.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'A complex type that contains settings governing when MediaTailor prefetches ads, and which dynamic variables that MediaTailor includes in the request to the ad decision server.',
          }),
        StreamId: z
          .string()
          .meta({
            description:
              'An optional stream identifier that MediaTailor uses to prefetch ads for multiple streams that use the same playback configuration. If <code>StreamId</code> is specified, MediaTailor returns all of the prefetch schedules with an exact match on <code>StreamId</code>. If not specified, MediaTailor returns all of the prefetch schedules for the playback configuration, regardless of <code>StreamId</code>.',
          })
          .exactOptional(),
      }),
    )
    .output(CreatePrefetchScheduleResponseSchema),
  deletePrefetchSchedulePlaybackConfigurationNameName: oc
    .route({
      method: 'DELETE',
      path: '/prefetchSchedule/{PlaybackConfigurationName}/{Name}',
      description:
        'Deletes a prefetch schedule for a specific playback configuration. If you call <code>DeletePrefetchSchedule</code> on an expired prefetch schedule, MediaTailor returns an HTTP 404 status code. For more information about ad prefetching, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/prefetching-ads.html">Using ad prefetching</a> in the <i>MediaTailor User Guide</i>.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(z.object({ Name: z.string(), PlaybackConfigurationName: z.string() }))
    .output(DeletePrefetchScheduleResponseSchema),
  getChannelChannelNameProgramProgramName: oc
    .route({
      method: 'GET',
      path: '/channel/{ChannelName}/program/{ProgramName}',
      description:
        'Describes a program within a channel. For information about programs, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-programs.html">Working with programs</a> in the <i>MediaTailor User Guide</i>.',
      successDescription: 'Success',
    })
    .input(z.object({ ChannelName: z.string(), ProgramName: z.string() }))
    .output(DescribeProgramResponseSchema),
  postChannelChannelNameProgramProgramName: oc
    .route({
      method: 'POST',
      path: '/channel/{ChannelName}/program/{ProgramName}',
      description:
        'Creates a program within a channel. For information about programs, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-programs.html">Working with programs</a> in the <i>MediaTailor User Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ChannelName: z.string(),
        ProgramName: z.string(),
        AdBreaks: z
          .array(AdBreakSchema)
          .meta({ description: 'The ad break configuration settings.' })
          .exactOptional(),
        LiveSourceName: z
          .string()
          .meta({ description: 'The name of the LiveSource for this Program.' })
          .exactOptional(),
        ScheduleConfiguration: z
          .object({
            ClipRange: z
              .intersection(
                ClipRangeSchema,
                z.any().meta({ description: 'Program clip range configuration.' }),
              )
              .exactOptional(),
            Transition: z
              .intersection(
                TransitionSchema,
                z.any().meta({ description: 'Program transition configurations.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Schedule configuration parameters. A channel must be stopped before changes can be made to the schedule.',
          }),
        SourceLocationName: z.string().meta({ description: 'The name of the source location.' }),
        VodSourceName: z
          .string()
          .meta({ description: "The name that's used to refer to a VOD source." })
          .exactOptional(),
      }),
    )
    .output(CreateProgramResponseSchema),
  putChannelChannelNameProgramProgramName: oc
    .route({
      method: 'PUT',
      path: '/channel/{ChannelName}/program/{ProgramName}',
      description: 'Updates a program within a channel.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ChannelName: z.string(),
        ProgramName: z.string(),
        AdBreaks: z
          .array(AdBreakSchema)
          .meta({ description: 'The ad break configuration settings.' })
          .exactOptional(),
        ScheduleConfiguration: z
          .object({
            ClipRange: z
              .intersection(
                ClipRangeSchema,
                z.any().meta({ description: 'Program clip range configuration.' }),
              )
              .exactOptional(),
            Transition: z
              .intersection(
                UpdateProgramTransitionSchema,
                z.any().meta({ description: 'Program transition configuration.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Schedule configuration parameters.' }),
      }),
    )
    .output(UpdateProgramResponseSchema),
  deleteChannelChannelNameProgramProgramName: oc
    .route({
      method: 'DELETE',
      path: '/channel/{ChannelName}/program/{ProgramName}',
      description:
        'Deletes a program within a channel. For information about programs, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-programs.html">Working with programs</a> in the <i>MediaTailor User Guide</i>.',
      successDescription: 'Success',
    })
    .input(z.object({ ChannelName: z.string(), ProgramName: z.string() }))
    .output(DeleteProgramResponseSchema),
  getSourceLocationSourceLocationName: oc
    .route({
      method: 'GET',
      path: '/sourceLocation/{SourceLocationName}',
      description:
        'Describes a source location. A source location is a container for sources. For more information about source locations, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-source-locations.html">Working with source locations</a> in the <i>MediaTailor User Guide</i>.',
      successDescription: 'Success',
    })
    .input(z.object({ SourceLocationName: z.string() }))
    .output(DescribeSourceLocationResponseSchema),
  postSourceLocationSourceLocationName: oc
    .route({
      method: 'POST',
      path: '/sourceLocation/{SourceLocationName}',
      description:
        'Creates a source location. A source location is a container for sources. For more information about source locations, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-source-locations.html">Working with source locations</a> in the <i>MediaTailor User Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        SourceLocationName: z.string(),
        AccessConfiguration: z
          .object({
            AccessType: z
              .intersection(
                AccessTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The type of authentication used to access content from <code>HttpConfiguration::BaseUrl</code> on your source location. Accepted value: <code>S3_SIGV4</code>.</p> <p> <code>S3_SIGV4</code> - AWS Signature Version 4 authentication for Amazon S3 hosted virtual-style access. If your source location base URL is an Amazon S3 bucket, MediaTailor can use AWS Signature Version 4 (SigV4) authentication to access the bucket where your source content is stored. Your MediaTailor source location baseURL must follow the S3 virtual hosted-style request URL format. For example, https://bucket-name.s3.Region.amazonaws.com/key-name.</p> <p>Before you can use <code>S3_SIGV4</code>, you must meet these requirements:</p> <p>• You must allow MediaTailor to access your S3 bucket by granting mediatailor.amazonaws.com principal access in IAM. For information about configuring access in IAM, see Access management in the IAM User Guide.</p> <p>• The mediatailor.amazonaws.com service principal must have permissions to read all top level manifests referenced by the VodSource packaging configurations.</p> <p>• The caller of the API must have s3:GetObject IAM permissions to read all top level manifests referenced by your MediaTailor VodSource packaging configurations.</p>',
                  }),
              )
              .exactOptional(),
            SecretsManagerAccessTokenConfiguration: z
              .intersection(
                SecretsManagerAccessTokenConfigurationSchema,
                z
                  .any()
                  .meta({
                    description: 'AWS Secrets Manager access token configuration parameters.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Access configuration parameters.' })
          .exactOptional(),
        DefaultSegmentDeliveryConfiguration: z
          .object({
            BaseUrl: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The hostname of the server that will be used to serve segments. This string must include the protocol, such as <b>https://</b>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              "The optional configuration for a server that serves segments. Use this if you want the segment delivery server to be different from the source location server. For example, you can configure your source location server to be an origination server, such as MediaPackage, and the segment delivery server to be a content delivery network (CDN), such as CloudFront. If you don't specify a segment delivery server, then the source location server is used.",
          })
          .exactOptional(),
        HttpConfiguration: z
          .object({
            BaseUrl: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The base URL for the source location host server. This string must include the protocol, such as <b>https://</b>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The HTTP configuration for the source location.' }),
        SegmentDeliveryConfigurations: z
          .array(SegmentDeliveryConfigurationSchema)
          .meta({
            description:
              'A list of the segment delivery configurations associated with this resource.',
          })
          .exactOptional(),
        tags: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              'The tags to assign to the source location. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateSourceLocationResponseSchema),
  putSourceLocationSourceLocationName: oc
    .route({
      method: 'PUT',
      path: '/sourceLocation/{SourceLocationName}',
      description:
        'Updates a source location. A source location is a container for sources. For more information about source locations, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-source-locations.html">Working with source locations</a> in the <i>MediaTailor User Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        SourceLocationName: z.string(),
        AccessConfiguration: z
          .object({
            AccessType: z
              .intersection(
                AccessTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The type of authentication used to access content from <code>HttpConfiguration::BaseUrl</code> on your source location. Accepted value: <code>S3_SIGV4</code>.</p> <p> <code>S3_SIGV4</code> - AWS Signature Version 4 authentication for Amazon S3 hosted virtual-style access. If your source location base URL is an Amazon S3 bucket, MediaTailor can use AWS Signature Version 4 (SigV4) authentication to access the bucket where your source content is stored. Your MediaTailor source location baseURL must follow the S3 virtual hosted-style request URL format. For example, https://bucket-name.s3.Region.amazonaws.com/key-name.</p> <p>Before you can use <code>S3_SIGV4</code>, you must meet these requirements:</p> <p>• You must allow MediaTailor to access your S3 bucket by granting mediatailor.amazonaws.com principal access in IAM. For information about configuring access in IAM, see Access management in the IAM User Guide.</p> <p>• The mediatailor.amazonaws.com service principal must have permissions to read all top level manifests referenced by the VodSource packaging configurations.</p> <p>• The caller of the API must have s3:GetObject IAM permissions to read all top level manifests referenced by your MediaTailor VodSource packaging configurations.</p>',
                  }),
              )
              .exactOptional(),
            SecretsManagerAccessTokenConfiguration: z
              .intersection(
                SecretsManagerAccessTokenConfigurationSchema,
                z
                  .any()
                  .meta({
                    description: 'AWS Secrets Manager access token configuration parameters.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Access configuration parameters.' })
          .exactOptional(),
        DefaultSegmentDeliveryConfiguration: z
          .object({
            BaseUrl: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The hostname of the server that will be used to serve segments. This string must include the protocol, such as <b>https://</b>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              "The optional configuration for a server that serves segments. Use this if you want the segment delivery server to be different from the source location server. For example, you can configure your source location server to be an origination server, such as MediaPackage, and the segment delivery server to be a content delivery network (CDN), such as CloudFront. If you don't specify a segment delivery server, then the source location server is used.",
          })
          .exactOptional(),
        HttpConfiguration: z
          .object({
            BaseUrl: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The base URL for the source location host server. This string must include the protocol, such as <b>https://</b>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The HTTP configuration for the source location.' }),
        SegmentDeliveryConfigurations: z
          .array(SegmentDeliveryConfigurationSchema)
          .meta({
            description:
              'A list of the segment delivery configurations associated with this resource.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateSourceLocationResponseSchema),
  deleteSourceLocationSourceLocationName: oc
    .route({
      method: 'DELETE',
      path: '/sourceLocation/{SourceLocationName}',
      description:
        'Deletes a source location. A source location is a container for sources. For more information about source locations, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-source-locations.html">Working with source locations</a> in the <i>MediaTailor User Guide</i>.',
      successDescription: 'Success',
    })
    .input(z.object({ SourceLocationName: z.string() }))
    .output(DeleteSourceLocationResponseSchema),
  getSourceLocationSourceLocationNameVodSourceVodSourceName: oc
    .route({
      method: 'GET',
      path: '/sourceLocation/{SourceLocationName}/vodSource/{VodSourceName}',
      description:
        'Provides details about a specific video on demand (VOD) source in a specific source location.',
      successDescription: 'Success',
    })
    .input(z.object({ SourceLocationName: z.string(), VodSourceName: z.string() }))
    .output(DescribeVodSourceResponseSchema),
  postSourceLocationSourceLocationNameVodSourceVodSourceName: oc
    .route({
      method: 'POST',
      path: '/sourceLocation/{SourceLocationName}/vodSource/{VodSourceName}',
      description: 'The VOD source configuration parameters.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        SourceLocationName: z.string(),
        VodSourceName: z.string(),
        HttpPackageConfigurations: z
          .array(HttpPackageConfigurationSchema)
          .meta({ description: "The VOD source's HTTP package configuration settings." }),
        tags: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              'The tags to assign to the VOD source. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateVodSourceResponseSchema),
  putSourceLocationSourceLocationNameVodSourceVodSourceName: oc
    .route({
      method: 'PUT',
      path: '/sourceLocation/{SourceLocationName}/vodSource/{VodSourceName}',
      description: "Updates a VOD source's configuration.",
      successDescription: 'Success',
    })
    .input(
      z.object({
        SourceLocationName: z.string(),
        VodSourceName: z.string(),
        HttpPackageConfigurations: z
          .array(HttpPackageConfigurationSchema)
          .meta({ description: "The VOD source's HTTP package configuration settings." }),
      }),
    )
    .output(UpdateVodSourceResponseSchema),
  deleteSourceLocationSourceLocationNameVodSourceVodSourceName: oc
    .route({
      method: 'DELETE',
      path: '/sourceLocation/{SourceLocationName}/vodSource/{VodSourceName}',
      description: 'The video on demand (VOD) source to delete.',
      successDescription: 'Success',
    })
    .input(z.object({ SourceLocationName: z.string(), VodSourceName: z.string() }))
    .output(DeleteVodSourceResponseSchema),
  getChannelChannelNamePolicy: oc
    .route({
      method: 'GET',
      path: '/channel/{ChannelName}/policy',
      description:
        "Returns the channel's IAM policy. IAM policies are used to control access to your channel.",
      successDescription: 'Success',
    })
    .input(z.object({ ChannelName: z.string() }))
    .output(GetChannelPolicyResponseSchema),
  putChannelChannelNamePolicy: oc
    .route({
      method: 'PUT',
      path: '/channel/{ChannelName}/policy',
      description:
        'Creates an IAM policy for the channel. IAM policies are used to control access to your channel.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ChannelName: z.string(),
        Policy: z
          .string()
          .meta({
            description: 'Adds an IAM role that determines the permissions of your channel.',
          }),
      }),
    )
    .output(PutChannelPolicyResponseSchema),
  deleteChannelChannelNamePolicy: oc
    .route({
      method: 'DELETE',
      path: '/channel/{ChannelName}/policy',
      description: 'The channel policy to delete.',
      successDescription: 'Success',
    })
    .input(z.object({ ChannelName: z.string() }))
    .output(DeleteChannelPolicyResponseSchema),
  getPlaybackConfigurationName: oc
    .route({
      method: 'GET',
      path: '/playbackConfiguration/{Name}',
      description:
        'Retrieves a playback configuration. For information about MediaTailor configurations, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/configurations.html">Working with configurations in AWS Elemental MediaTailor</a>.',
      successDescription: 'Success',
    })
    .input(z.object({ Name: z.string() }))
    .output(GetPlaybackConfigurationResponseSchema),
  deletePlaybackConfigurationName: oc
    .route({
      method: 'DELETE',
      path: '/playbackConfiguration/{Name}',
      description:
        'Deletes a playback configuration. For information about MediaTailor configurations, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/configurations.html">Working with configurations in AWS Elemental MediaTailor</a>.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(z.object({ Name: z.string() }))
    .output(DeletePlaybackConfigurationResponseSchema),
  getChannelChannelNameSchedule: oc
    .route({
      method: 'GET',
      path: '/channel/{ChannelName}/schedule',
      description: "Retrieves information about your channel's schedule.",
      successDescription: 'Success',
    })
    .input(
      z.object({
        ChannelName: z.string(),
        durationMinutes: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(GetChannelScheduleResponseSchema),
  getAlertsResourceArn: oc
    .route({
      method: 'GET',
      path: '/alerts#resourceArn',
      description:
        'Lists the alerts that are associated with a MediaTailor channel assembly resource.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        resourceArn: z.string(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListAlertsResponseSchema),
  getChannels: oc
    .route({
      method: 'GET',
      path: '/channels',
      description:
        'Retrieves information about the channels that are associated with the current AWS account.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListChannelsResponseSchema),
  getSourceLocationSourceLocationNameLiveSources: oc
    .route({
      method: 'GET',
      path: '/sourceLocation/{SourceLocationName}/liveSources',
      description:
        'Lists the live sources contained in a source location. A source represents a piece of content.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        SourceLocationName: z.string(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListLiveSourcesResponseSchema),
  getPlaybackConfigurations: oc
    .route({
      method: 'GET',
      path: '/playbackConfigurations',
      description:
        'Retrieves existing playback configurations. For information about MediaTailor configurations, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/configurations.html">Working with Configurations in AWS Elemental MediaTailor</a>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListPlaybackConfigurationsResponseSchema),
  postPrefetchSchedulePlaybackConfigurationName: oc
    .route({
      method: 'POST',
      path: '/prefetchSchedule/{PlaybackConfigurationName}',
      description: 'Lists the prefetch schedules for a playback configuration.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        PlaybackConfigurationName: z.string(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        StreamId: z
          .string()
          .meta({
            description:
              'An optional filtering parameter whereby MediaTailor filters the prefetch schedules to include only specific streams.',
          })
          .exactOptional(),
      }),
    )
    .output(ListPrefetchSchedulesResponseSchema),
  getSourceLocations: oc
    .route({
      method: 'GET',
      path: '/sourceLocations',
      description:
        'Lists the source locations for a channel. A source location defines the host server URL, and contains a list of sources.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListSourceLocationsResponseSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{ResourceArn}',
      description:
        'A list of tags that are associated with this resource. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
      successDescription: 'Success',
    })
    .input(z.object({ ResourceArn: z.string() }))
    .output(ListTagsForResourceResponseSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags/{ResourceArn}',
      description:
        'The resource to tag. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        ResourceArn: z.string(),
        tags: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              'The tags to assign to the resource. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
          }),
      }),
    ),
  getSourceLocationSourceLocationNameVodSources: oc
    .route({
      method: 'GET',
      path: '/sourceLocation/{SourceLocationName}/vodSources',
      description:
        'Lists the VOD sources contained in a source location. A source represents a piece of content.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        SourceLocationName: z.string(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListVodSourcesResponseSchema),
  putPlaybackConfiguration: oc
    .route({
      method: 'PUT',
      path: '/playbackConfiguration',
      description:
        'Creates a playback configuration. For information about MediaTailor configurations, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/configurations.html">Working with configurations in AWS Elemental MediaTailor</a>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        AdDecisionServerUrl: z
          .string()
          .meta({
            description:
              'The URL for the ad decision server (ADS). This includes the specification of static parameters and placeholders for dynamic parameters. AWS Elemental MediaTailor substitutes player-specific and session-specific parameters as needed when calling the ADS. Alternately, for testing you can provide a static VAST URL. The maximum length is 25,000 characters.',
          })
          .exactOptional(),
        AvailSuppression: z
          .object({
            Mode: z
              .intersection(
                ModeSchema,
                z
                  .any()
                  .meta({
                    description:
                      "Sets the ad suppression mode. By default, ad suppression is off and all ad breaks are filled with ads or slate. When Mode is set to <code>BEHIND_LIVE_EDGE</code>, ad suppression is active and MediaTailor won't fill ad breaks on or behind the ad suppression Value time in the manifest lookback window.",
                  }),
              )
              .exactOptional(),
            Value: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "A live edge offset time in HH:MM:SS. MediaTailor won't fill ad breaks on or behind this time in the manifest lookback window. If Value is set to 00:00:00, it is in sync with the live edge, and MediaTailor won't fill any ad breaks on or behind the live edge. If you set a Value time, MediaTailor won't fill any ad breaks on or behind this time in the manifest lookback window. For example, if you set 00:45:00, then MediaTailor will fill ad breaks that occur within 45 minutes behind the live edge, but won't fill ad breaks on or behind 45 minutes behind the live edge.",
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The configuration for avail suppression, also known as ad suppression. For more information about ad suppression, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/ad-behavior.html">Ad Suppression</a>.',
          })
          .exactOptional(),
        Bumper: z
          .object({
            EndUrl: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The URL for the end bumper asset.' }),
              )
              .exactOptional(),
            StartUrl: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The URL for the start bumper asset.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The configuration for bumpers. Bumpers are short audio or video clips that play at the start or before the end of an ad break. To learn more about bumpers, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/bumpers.html">Bumpers</a>.',
          })
          .exactOptional(),
        CdnConfiguration: z
          .object({
            AdSegmentUrlPrefix: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "A non-default content delivery network (CDN) to serve ad segments. By default, AWS Elemental MediaTailor uses Amazon CloudFront with default cache settings as its CDN for ad segments. To set up an alternate CDN, create a rule in your CDN for the origin ads.mediatailor.<i>&lt;region&gt;</i>.amazonaws.com. Then specify the rule's name in this <code>AdSegmentUrlPrefix</code>. When AWS Elemental MediaTailor serves a manifest, it reports your CDN as the source for ad segments.",
                  }),
              )
              .exactOptional(),
            ContentSegmentUrlPrefix: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "A content delivery network (CDN) to cache content segments, so that content requests don’t always have to go to the origin server. First, create a rule in your CDN for the content segment origin server. Then specify the rule's name in this <code>ContentSegmentUrlPrefix</code>. When AWS Elemental MediaTailor serves a manifest, it reports your CDN as the source for content segments.",
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The configuration for using a content delivery network (CDN), like Amazon CloudFront, for content and ad segment management.',
          })
          .exactOptional(),
        ConfigurationAliases: z
          .record(z.string(), MapOfStringSchema)
          .meta({ description: 'The predefined aliases for dynamic variables.' })
          .exactOptional(),
        DashConfiguration: z
          .object({
            MpdLocation: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The setting that controls whether MediaTailor includes the Location tag in DASH manifests. MediaTailor populates the Location tag with the URL for manifest update requests, to be used by players that don't support sticky redirects. Disable this if you have CDN routing rules set up for accessing MediaTailor manifests, and you are either using client-side reporting or your players support sticky HTTP redirects. Valid values are <code>DISABLED</code> and <code>EMT_DEFAULT</code>. The <code>EMT_DEFAULT</code> setting enables the inclusion of the tag and is the default value.",
                  }),
              )
              .exactOptional(),
            OriginManifestType: z
              .intersection(
                OriginManifestTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The setting that controls whether MediaTailor handles manifests from the origin server as multi-period manifests or single-period manifests. If your origin server produces single-period manifests, set this to <code>SINGLE_PERIOD</code>. The default setting is <code>MULTI_PERIOD</code>. For multi-period manifests, omit this setting or set it to <code>MULTI_PERIOD</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The configuration for DASH PUT operations.' })
          .exactOptional(),
        LivePreRollConfiguration: z
          .object({
            AdDecisionServerUrl: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The URL for the ad decision server (ADS) for pre-roll ads. This includes the specification of static parameters and placeholders for dynamic parameters. AWS Elemental MediaTailor substitutes player-specific and session-specific parameters as needed when calling the ADS. Alternately, for testing, you can provide a static VAST URL. The maximum length is 25,000 characters.',
                  }),
              )
              .exactOptional(),
            MaxDurationSeconds: z
              .intersection(
                IntegerSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The maximum allowed duration for the pre-roll ad avail. AWS Elemental MediaTailor won't play pre-roll ads to exceed this duration, regardless of the total duration of ads that the ADS returns.",
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The configuration for pre-roll ad insertion.' })
          .exactOptional(),
        ManifestProcessingRules: z
          .object({
            AdMarkerPassthrough: z
              .intersection(
                AdMarkerPassthroughSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>For HLS, when set to <code>true</code>, MediaTailor passes through <code>EXT-X-CUE-IN</code>, <code>EXT-X-CUE-OUT</code>, and <code>EXT-X-SPLICEPOINT-SCTE35</code> ad markers from the origin manifest to the MediaTailor personalized manifest.</p> <p>No logic is applied to these ad markers. For example, if <code>EXT-X-CUE-OUT</code> has a value of <code>60</code>, but no ads are filled for that ad break, MediaTailor will not set the value to <code>0</code>.</p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The configuration for manifest processing rules. Manifest processing rules enable customization of the personalized manifests created by MediaTailor.',
          })
          .exactOptional(),
        Name: z.string().meta({ description: 'The identifier for the playback configuration.' }),
        PersonalizationThresholdSeconds: z
          .int()
          .min(1)
          .meta({
            description:
              'Defines the maximum duration of underfilled ad time (in seconds) allowed in an ad break. If the duration of underfilled ad time exceeds the personalization threshold, then the personalization of the ad break is abandoned and the underlying content is shown. This feature applies to <i>ad replacement</i> in live and VOD streams, rather than ad insertion, because it relies on an underlying content stream. For more information about ad break behavior, including ad replacement and insertion, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/ad-behavior.html">Ad Behavior in AWS Elemental MediaTailor</a>.',
          })
          .exactOptional(),
        SlateAdUrl: z
          .string()
          .meta({
            description:
              "The URL for a high-quality video asset to transcode and use to fill in time that's not used by ads. AWS Elemental MediaTailor shows the slate to fill in gaps in media content. Configuring the slate is optional for non-VPAID configurations. For VPAID, the slate is required because MediaTailor provides it in the slots that are designated for dynamic ad content. The slate must be a high-quality asset that contains both audio and video.",
          })
          .exactOptional(),
        tags: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              'The tags to assign to the playback configuration. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
          })
          .exactOptional(),
        TranscodeProfileName: z
          .string()
          .meta({
            description:
              'The name that is used to associate this playback configuration with a custom transcode profile. This overrides the dynamic transcoding defaults of MediaTailor. Use this only if you have already set up custom profiles with the help of AWS Support.',
          })
          .exactOptional(),
        VideoContentSourceUrl: z
          .string()
          .meta({
            description:
              'The URL prefix for the parent manifest for the stream, minus the asset ID. The maximum length is 512 characters.',
          })
          .exactOptional(),
      }),
    )
    .output(PutPlaybackConfigurationResponseSchema),
  putChannelChannelNameStart: oc
    .route({
      method: 'PUT',
      path: '/channel/{ChannelName}/start',
      description:
        'Starts a channel. For information about MediaTailor channels, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-channels.html">Working with channels</a> in the <i>MediaTailor User Guide</i>.',
      successDescription: 'Success',
    })
    .input(z.object({ ChannelName: z.string() }))
    .output(StartChannelResponseSchema),
  putChannelChannelNameStop: oc
    .route({
      method: 'PUT',
      path: '/channel/{ChannelName}/stop',
      description:
        'Stops a channel. For information about MediaTailor channels, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-channels.html">Working with channels</a> in the <i>MediaTailor User Guide</i>.',
      successDescription: 'Success',
    })
    .input(z.object({ ChannelName: z.string() }))
    .output(StopChannelResponseSchema),
  deleteTagsResourceArnTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/tags/{ResourceArn}#tagKeys',
      description: 'The resource to untag.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        ResourceArn: z.string(),
        tagKeys: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(StringSchema),
        ),
      }),
    ),
}
