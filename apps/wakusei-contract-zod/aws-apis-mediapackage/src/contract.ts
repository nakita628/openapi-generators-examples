import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AdMarkersSchema,
  AdTriggersSchema,
  AdsOnDeliveryRestrictionsSchema,
  BooleanSchema,
  CmafEncryptionSchema,
  ConfigureLogsResponseSchema,
  CreateChannelResponseSchema,
  CreateHarvestJobResponseSchema,
  CreateOriginEndpointResponseSchema,
  DashEncryptionSchema,
  DeleteChannelResponseSchema,
  DeleteOriginEndpointResponseSchema,
  DescribeChannelResponseSchema,
  DescribeHarvestJobResponseSchema,
  DescribeOriginEndpointResponseSchema,
  HlsEncryptionSchema,
  IntegerSchema,
  ListChannelsResponseSchema,
  ListHarvestJobsResponseSchema,
  ListOfHlsManifestCreateOrUpdateParametersSchema,
  ListOfPeriodTriggersElementSchema,
  ListOriginEndpointsResponseSchema,
  ListTagsForResourceResponseSchema,
  ManifestLayoutSchema,
  MssEncryptionSchema,
  PlaylistTypeSchema,
  ProfileSchema,
  RotateChannelCredentialsResponseSchema,
  RotateIngestEndpointCredentialsResponseSchema,
  SegmentTemplateFormatSchema,
  StreamSelectionSchema,
  StringSchema,
  UpdateChannelResponseSchema,
  UpdateOriginEndpointResponseSchema,
  UtcTimingSchema,
} from './components'

export const contract = {
  putChannelsIdConfigureLogs: oc
    .route({
      method: 'PUT',
      path: '/channels/{id}/configure_logs',
      description: "Changes the Channel's properities to configure log subscription",
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        egressAccessLogs: z
          .object({
            LogGroupName: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'Customize the log group name.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Configure egress access logging.' })
          .exactOptional(),
        ingressAccessLogs: z
          .object({
            LogGroupName: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'Customize the log group name.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Configure ingress access logging.' })
          .exactOptional(),
      }),
    )
    .output(ConfigureLogsResponseSchema),
  getChannels: oc
    .route({
      method: 'GET',
      path: '/channels',
      description: 'Returns a collection of Channels.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListChannelsResponseSchema),
  postChannels: oc
    .route({
      method: 'POST',
      path: '/channels',
      description: 'Creates a new Channel.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        description: z
          .string()
          .meta({ description: 'A short text description of the Channel.' })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'The ID of the Channel. The ID must be unique within the region and it\ncannot be changed after a Channel is created.\n',
          }),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'A collection of tags associated with a resource' })
          .exactOptional(),
      }),
    )
    .output(CreateChannelResponseSchema),
  getHarvestJobs: oc
    .route({
      method: 'GET',
      path: '/harvest_jobs',
      description: 'Returns a collection of HarvestJob records.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        includeChannelId: z.string().exactOptional(),
        includeStatus: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListHarvestJobsResponseSchema),
  postHarvestJobs: oc
    .route({
      method: 'POST',
      path: '/harvest_jobs',
      description: 'Creates a new HarvestJob record.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        endTime: z
          .string()
          .meta({ description: 'The end of the time-window which will be harvested\n' }),
        id: z
          .string()
          .meta({
            description:
              'The ID of the HarvestJob. The ID must be unique within the region\nand it cannot be changed after the HarvestJob is submitted\n',
          }),
        originEndpointId: z
          .string()
          .meta({
            description:
              'The ID of the OriginEndpoint that the HarvestJob will harvest from.\nThis cannot be changed after the HarvestJob is submitted.\n',
          }),
        s3Destination: z
          .object({
            BucketName: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The name of an S3 bucket within which harvested content will be exported\n',
                  }),
              )
              .exactOptional(),
            ManifestKey: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The key in the specified S3 bucket where the harvested top-level manifest will be placed.\n',
                  }),
              )
              .exactOptional(),
            RoleArn: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({ description: 'The IAM role used to write to the specified S3 bucket\n' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Configuration parameters for where in an S3 bucket to place the harvested content\n',
          }),
        startTime: z
          .string()
          .meta({ description: 'The start of the time-window which will be harvested\n' }),
      }),
    )
    .output(CreateHarvestJobResponseSchema),
  getOriginEndpoints: oc
    .route({
      method: 'GET',
      path: '/origin_endpoints',
      description: 'Returns a collection of OriginEndpoint records.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        channelId: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListOriginEndpointsResponseSchema),
  postOriginEndpoints: oc
    .route({
      method: 'POST',
      path: '/origin_endpoints',
      description: 'Creates a new OriginEndpoint record.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        authorization: z
          .object({
            CdnIdentifierSecret: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Resource Name (ARN) for the secret in Secrets Manager that your Content Distribution Network (CDN) uses for authorization to access your endpoint.\n',
                  }),
              )
              .exactOptional(),
            SecretsRoleArn: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Resource Name (ARN) for the IAM role that allows MediaPackage to communicate with AWS Secrets Manager.\n',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'CDN Authorization credentials' })
          .exactOptional(),
        channelId: z
          .string()
          .meta({
            description:
              'The ID of the Channel that the OriginEndpoint will be associated with.\nThis cannot be changed after the OriginEndpoint is created.\n',
          }),
        cmafPackage: z
          .object({
            Encryption: z.intersection(CmafEncryptionSchema, z.any()).exactOptional(),
            HlsManifests: z
              .intersection(
                ListOfHlsManifestCreateOrUpdateParametersSchema,
                z.any().meta({ description: 'A list of HLS manifest configurations' }),
              )
              .exactOptional(),
            SegmentDurationSeconds: z
              .intersection(
                IntegerSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Duration (in seconds) of each segment. Actual segments will be\nrounded to the nearest multiple of the source segment duration.\n',
                  }),
              )
              .exactOptional(),
            SegmentPrefix: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'An optional custom string that is prepended to the name of each segment. If not specified, it defaults to the ChannelId.',
                  }),
              )
              .exactOptional(),
            StreamSelection: z.intersection(StreamSelectionSchema, z.any()).exactOptional(),
          })
          .meta({
            description: 'A Common Media Application Format (CMAF) packaging configuration.',
          })
          .exactOptional(),
        dashPackage: z
          .object({
            AdTriggers: z.intersection(AdTriggersSchema, z.any()).exactOptional(),
            AdsOnDeliveryRestrictions: z
              .intersection(AdsOnDeliveryRestrictionsSchema, z.any())
              .exactOptional(),
            Encryption: z.intersection(DashEncryptionSchema, z.any()).exactOptional(),
            IncludeIframeOnlyStream: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'When enabled, an I-Frame only stream will be included in the output.',
                  }),
              )
              .exactOptional(),
            ManifestLayout: z
              .intersection(
                ManifestLayoutSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Determines the position of some tags in the Media Presentation Description (MPD).  When set to FULL, elements like SegmentTemplate and ContentProtection are included in each Representation.  When set to COMPACT, duplicate elements are combined and presented at the AdaptationSet level.',
                  }),
              )
              .exactOptional(),
            ManifestWindowSeconds: z
              .intersection(
                IntegerSchema,
                z
                  .any()
                  .meta({ description: 'Time window (in seconds) contained in each manifest.' }),
              )
              .exactOptional(),
            MinBufferTimeSeconds: z
              .intersection(
                IntegerSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Minimum duration (in seconds) that a player will buffer media before starting the presentation.',
                  }),
              )
              .exactOptional(),
            MinUpdatePeriodSeconds: z
              .intersection(
                IntegerSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Minimum duration (in seconds) between potential changes to the Dynamic Adaptive Streaming over HTTP (DASH) Media Presentation Description (MPD).',
                  }),
              )
              .exactOptional(),
            PeriodTriggers: z
              .intersection(
                ListOfPeriodTriggersElementSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A list of triggers that controls when the outgoing Dynamic Adaptive Streaming over HTTP (DASH)\nMedia Presentation Description (MPD) will be partitioned into multiple periods. If empty, the content will not\nbe partitioned into more than one period. If the list contains "ADS", new periods will be created where\nthe Channel source contains SCTE-35 ad markers.\n',
                  }),
              )
              .exactOptional(),
            Profile: z
              .intersection(
                ProfileSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Dynamic Adaptive Streaming over HTTP (DASH) profile type.  When set to "HBBTV_1_5", HbbTV 1.5 compliant output is enabled. When set to "DVB-DASH_2014", DVB-DASH 2014 compliant output is enabled.',
                  }),
              )
              .exactOptional(),
            SegmentDurationSeconds: z
              .intersection(
                IntegerSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Duration (in seconds) of each segment. Actual segments will be\nrounded to the nearest multiple of the source segment duration.\n',
                  }),
              )
              .exactOptional(),
            SegmentTemplateFormat: z
              .intersection(
                SegmentTemplateFormatSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Determines the type of SegmentTemplate included in the Media Presentation Description (MPD).  When set to NUMBER_WITH_TIMELINE, a full timeline is presented in each SegmentTemplate, with $Number$ media URLs.  When set to TIME_WITH_TIMELINE, a full timeline is presented in each SegmentTemplate, with $Time$ media URLs. When set to NUMBER_WITH_DURATION, only a duration is included in each SegmentTemplate, with $Number$ media URLs.',
                  }),
              )
              .exactOptional(),
            StreamSelection: z.intersection(StreamSelectionSchema, z.any()).exactOptional(),
            SuggestedPresentationDelaySeconds: z
              .intersection(
                IntegerSchema,
                z
                  .any()
                  .meta({
                    description: 'Duration (in seconds) to delay live content before presentation.',
                  }),
              )
              .exactOptional(),
            UtcTiming: z
              .intersection(
                UtcTimingSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Determines the type of UTCTiming included in the Media Presentation Description (MPD)',
                  }),
              )
              .exactOptional(),
            UtcTimingUri: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the value attribute of the UTCTiming field when utcTiming is set to HTTP-ISO, HTTP-HEAD or HTTP-XSDATE',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'A Dynamic Adaptive Streaming over HTTP (DASH) packaging configuration.',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'A short text description of the OriginEndpoint.' })
          .exactOptional(),
        hlsPackage: z
          .object({
            AdMarkers: z
              .intersection(
                AdMarkersSchema,
                z
                  .any()
                  .meta({
                    description:
                      'This setting controls how ad markers are included in the packaged OriginEndpoint.\n"NONE" will omit all SCTE-35 ad markers from the output.\n"PASSTHROUGH" causes the manifest to contain a copy of the SCTE-35 ad\nmarkers (comments) taken directly from the input HTTP Live Streaming (HLS) manifest.\n"SCTE35_ENHANCED" generates ad markers and blackout tags based on SCTE-35\nmessages in the input source.\n"DATERANGE" inserts EXT-X-DATERANGE tags to signal ad and program transition events \nin HLS and CMAF manifests. For this option, you must set a programDateTimeIntervalSeconds value \nthat is greater than 0.\n',
                  }),
              )
              .exactOptional(),
            AdTriggers: z.intersection(AdTriggersSchema, z.any()).exactOptional(),
            AdsOnDeliveryRestrictions: z
              .intersection(AdsOnDeliveryRestrictionsSchema, z.any())
              .exactOptional(),
            Encryption: z.intersection(HlsEncryptionSchema, z.any()).exactOptional(),
            IncludeDvbSubtitles: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'When enabled, MediaPackage passes through digital video broadcasting (DVB) subtitles into the output.',
                  }),
              )
              .exactOptional(),
            IncludeIframeOnlyStream: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'When enabled, an I-Frame only stream will be included in the output.',
                  }),
              )
              .exactOptional(),
            PlaylistType: z
              .intersection(
                PlaylistTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The HTTP Live Streaming (HLS) playlist type.\nWhen either "EVENT" or "VOD" is specified, a corresponding EXT-X-PLAYLIST-TYPE\nentry will be included in the media playlist.\n',
                  }),
              )
              .exactOptional(),
            PlaylistWindowSeconds: z
              .intersection(
                IntegerSchema,
                z
                  .any()
                  .meta({
                    description: 'Time window (in seconds) contained in each parent manifest.',
                  }),
              )
              .exactOptional(),
            ProgramDateTimeIntervalSeconds: z
              .intersection(
                IntegerSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The interval (in seconds) between each EXT-X-PROGRAM-DATE-TIME tag\ninserted into manifests. Additionally, when an interval is specified\nID3Timed Metadata messages will be generated every 5 seconds using the\ningest time of the content.\nIf the interval is not specified, or set to 0, then\nno EXT-X-PROGRAM-DATE-TIME tags will be inserted into manifests and no\nID3Timed Metadata messages will be generated. Note that irrespective\nof this parameter, if any ID3 Timed Metadata is found in HTTP Live Streaming (HLS) input,\nit will be passed through to HLS output.\n',
                  }),
              )
              .exactOptional(),
            SegmentDurationSeconds: z
              .intersection(
                IntegerSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Duration (in seconds) of each fragment. Actual fragments will be\nrounded to the nearest multiple of the source fragment duration.\n',
                  }),
              )
              .exactOptional(),
            StreamSelection: z.intersection(StreamSelectionSchema, z.any()).exactOptional(),
            UseAudioRenditionGroup: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'When enabled, audio streams will be placed in rendition groups in the output.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'An HTTP Live Streaming (HLS) packaging configuration.' })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'The ID of the OriginEndpoint.  The ID must be unique within the region\nand it cannot be changed after the OriginEndpoint is created.\n',
          }),
        manifestName: z
          .string()
          .meta({
            description:
              'A short string that will be used as the filename of the OriginEndpoint URL (defaults to "index").',
          })
          .exactOptional(),
        mssPackage: z
          .object({
            Encryption: z.intersection(MssEncryptionSchema, z.any()).exactOptional(),
            ManifestWindowSeconds: z
              .intersection(
                IntegerSchema,
                z
                  .any()
                  .meta({
                    description: 'The time window (in seconds) contained in each manifest.',
                  }),
              )
              .exactOptional(),
            SegmentDurationSeconds: z
              .intersection(
                IntegerSchema,
                z.any().meta({ description: 'The duration (in seconds) of each segment.' }),
              )
              .exactOptional(),
            StreamSelection: z.intersection(StreamSelectionSchema, z.any()).exactOptional(),
          })
          .meta({ description: 'A Microsoft Smooth Streaming (MSS) packaging configuration.' })
          .exactOptional(),
        origination: z
          .enum(['ALLOW', 'DENY'])
          .meta({
            description:
              'Control whether origination of video is allowed for this OriginEndpoint. If set to ALLOW, the OriginEndpoint\nmay by requested, pursuant to any other form of access control. If set to DENY, the OriginEndpoint may not be\nrequested. This can be helpful for Live to VOD harvesting, or for temporarily disabling origination\n',
          })
          .exactOptional(),
        startoverWindowSeconds: z
          .int()
          .meta({
            description:
              'Maximum duration (seconds) of content to retain for startover playback.\nIf not specified, startover playback will be disabled for the OriginEndpoint.\n',
          })
          .exactOptional(),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'A collection of tags associated with a resource' })
          .exactOptional(),
        timeDelaySeconds: z
          .int()
          .meta({
            description:
              'Amount of delay (seconds) to enforce on the playback of live content.\nIf not specified, there will be no time delay in effect for the OriginEndpoint.\n',
          })
          .exactOptional(),
        whitelist: z
          .array(StringSchema)
          .meta({
            description:
              'A list of source IP CIDR blocks that will be allowed to access the OriginEndpoint.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateOriginEndpointResponseSchema),
  getChannelsId: oc
    .route({
      method: 'GET',
      path: '/channels/{id}',
      description: 'Gets details about a Channel.',
      successDescription: 'Success',
    })
    .input(z.object({ id: z.string() }))
    .output(DescribeChannelResponseSchema),
  putChannelsId: oc
    .route({
      method: 'PUT',
      path: '/channels/{id}',
      description: 'Updates an existing Channel.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        description: z
          .string()
          .meta({ description: 'A short text description of the Channel.' })
          .exactOptional(),
      }),
    )
    .output(UpdateChannelResponseSchema),
  deleteChannelsId: oc
    .route({
      method: 'DELETE',
      path: '/channels/{id}',
      description: 'Deletes an existing Channel.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(z.object({ id: z.string() }))
    .output(DeleteChannelResponseSchema),
  getOriginEndpointsId: oc
    .route({
      method: 'GET',
      path: '/origin_endpoints/{id}',
      description: 'Gets details about an existing OriginEndpoint.',
      successDescription: 'Success',
    })
    .input(z.object({ id: z.string() }))
    .output(DescribeOriginEndpointResponseSchema),
  putOriginEndpointsId: oc
    .route({
      method: 'PUT',
      path: '/origin_endpoints/{id}',
      description: 'Updates an existing OriginEndpoint.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        id: z.string(),
        authorization: z
          .object({
            CdnIdentifierSecret: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Resource Name (ARN) for the secret in Secrets Manager that your Content Distribution Network (CDN) uses for authorization to access your endpoint.\n',
                  }),
              )
              .exactOptional(),
            SecretsRoleArn: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Resource Name (ARN) for the IAM role that allows MediaPackage to communicate with AWS Secrets Manager.\n',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'CDN Authorization credentials' })
          .exactOptional(),
        cmafPackage: z
          .object({
            Encryption: z.intersection(CmafEncryptionSchema, z.any()).exactOptional(),
            HlsManifests: z
              .intersection(
                ListOfHlsManifestCreateOrUpdateParametersSchema,
                z.any().meta({ description: 'A list of HLS manifest configurations' }),
              )
              .exactOptional(),
            SegmentDurationSeconds: z
              .intersection(
                IntegerSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Duration (in seconds) of each segment. Actual segments will be\nrounded to the nearest multiple of the source segment duration.\n',
                  }),
              )
              .exactOptional(),
            SegmentPrefix: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'An optional custom string that is prepended to the name of each segment. If not specified, it defaults to the ChannelId.',
                  }),
              )
              .exactOptional(),
            StreamSelection: z.intersection(StreamSelectionSchema, z.any()).exactOptional(),
          })
          .meta({
            description: 'A Common Media Application Format (CMAF) packaging configuration.',
          })
          .exactOptional(),
        dashPackage: z
          .object({
            AdTriggers: z.intersection(AdTriggersSchema, z.any()).exactOptional(),
            AdsOnDeliveryRestrictions: z
              .intersection(AdsOnDeliveryRestrictionsSchema, z.any())
              .exactOptional(),
            Encryption: z.intersection(DashEncryptionSchema, z.any()).exactOptional(),
            IncludeIframeOnlyStream: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'When enabled, an I-Frame only stream will be included in the output.',
                  }),
              )
              .exactOptional(),
            ManifestLayout: z
              .intersection(
                ManifestLayoutSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Determines the position of some tags in the Media Presentation Description (MPD).  When set to FULL, elements like SegmentTemplate and ContentProtection are included in each Representation.  When set to COMPACT, duplicate elements are combined and presented at the AdaptationSet level.',
                  }),
              )
              .exactOptional(),
            ManifestWindowSeconds: z
              .intersection(
                IntegerSchema,
                z
                  .any()
                  .meta({ description: 'Time window (in seconds) contained in each manifest.' }),
              )
              .exactOptional(),
            MinBufferTimeSeconds: z
              .intersection(
                IntegerSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Minimum duration (in seconds) that a player will buffer media before starting the presentation.',
                  }),
              )
              .exactOptional(),
            MinUpdatePeriodSeconds: z
              .intersection(
                IntegerSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Minimum duration (in seconds) between potential changes to the Dynamic Adaptive Streaming over HTTP (DASH) Media Presentation Description (MPD).',
                  }),
              )
              .exactOptional(),
            PeriodTriggers: z
              .intersection(
                ListOfPeriodTriggersElementSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A list of triggers that controls when the outgoing Dynamic Adaptive Streaming over HTTP (DASH)\nMedia Presentation Description (MPD) will be partitioned into multiple periods. If empty, the content will not\nbe partitioned into more than one period. If the list contains "ADS", new periods will be created where\nthe Channel source contains SCTE-35 ad markers.\n',
                  }),
              )
              .exactOptional(),
            Profile: z
              .intersection(
                ProfileSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Dynamic Adaptive Streaming over HTTP (DASH) profile type.  When set to "HBBTV_1_5", HbbTV 1.5 compliant output is enabled. When set to "DVB-DASH_2014", DVB-DASH 2014 compliant output is enabled.',
                  }),
              )
              .exactOptional(),
            SegmentDurationSeconds: z
              .intersection(
                IntegerSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Duration (in seconds) of each segment. Actual segments will be\nrounded to the nearest multiple of the source segment duration.\n',
                  }),
              )
              .exactOptional(),
            SegmentTemplateFormat: z
              .intersection(
                SegmentTemplateFormatSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Determines the type of SegmentTemplate included in the Media Presentation Description (MPD).  When set to NUMBER_WITH_TIMELINE, a full timeline is presented in each SegmentTemplate, with $Number$ media URLs.  When set to TIME_WITH_TIMELINE, a full timeline is presented in each SegmentTemplate, with $Time$ media URLs. When set to NUMBER_WITH_DURATION, only a duration is included in each SegmentTemplate, with $Number$ media URLs.',
                  }),
              )
              .exactOptional(),
            StreamSelection: z.intersection(StreamSelectionSchema, z.any()).exactOptional(),
            SuggestedPresentationDelaySeconds: z
              .intersection(
                IntegerSchema,
                z
                  .any()
                  .meta({
                    description: 'Duration (in seconds) to delay live content before presentation.',
                  }),
              )
              .exactOptional(),
            UtcTiming: z
              .intersection(
                UtcTimingSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Determines the type of UTCTiming included in the Media Presentation Description (MPD)',
                  }),
              )
              .exactOptional(),
            UtcTimingUri: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the value attribute of the UTCTiming field when utcTiming is set to HTTP-ISO, HTTP-HEAD or HTTP-XSDATE',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'A Dynamic Adaptive Streaming over HTTP (DASH) packaging configuration.',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'A short text description of the OriginEndpoint.' })
          .exactOptional(),
        hlsPackage: z
          .object({
            AdMarkers: z
              .intersection(
                AdMarkersSchema,
                z
                  .any()
                  .meta({
                    description:
                      'This setting controls how ad markers are included in the packaged OriginEndpoint.\n"NONE" will omit all SCTE-35 ad markers from the output.\n"PASSTHROUGH" causes the manifest to contain a copy of the SCTE-35 ad\nmarkers (comments) taken directly from the input HTTP Live Streaming (HLS) manifest.\n"SCTE35_ENHANCED" generates ad markers and blackout tags based on SCTE-35\nmessages in the input source.\n"DATERANGE" inserts EXT-X-DATERANGE tags to signal ad and program transition events \nin HLS and CMAF manifests. For this option, you must set a programDateTimeIntervalSeconds value \nthat is greater than 0.\n',
                  }),
              )
              .exactOptional(),
            AdTriggers: z.intersection(AdTriggersSchema, z.any()).exactOptional(),
            AdsOnDeliveryRestrictions: z
              .intersection(AdsOnDeliveryRestrictionsSchema, z.any())
              .exactOptional(),
            Encryption: z.intersection(HlsEncryptionSchema, z.any()).exactOptional(),
            IncludeDvbSubtitles: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'When enabled, MediaPackage passes through digital video broadcasting (DVB) subtitles into the output.',
                  }),
              )
              .exactOptional(),
            IncludeIframeOnlyStream: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'When enabled, an I-Frame only stream will be included in the output.',
                  }),
              )
              .exactOptional(),
            PlaylistType: z
              .intersection(
                PlaylistTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The HTTP Live Streaming (HLS) playlist type.\nWhen either "EVENT" or "VOD" is specified, a corresponding EXT-X-PLAYLIST-TYPE\nentry will be included in the media playlist.\n',
                  }),
              )
              .exactOptional(),
            PlaylistWindowSeconds: z
              .intersection(
                IntegerSchema,
                z
                  .any()
                  .meta({
                    description: 'Time window (in seconds) contained in each parent manifest.',
                  }),
              )
              .exactOptional(),
            ProgramDateTimeIntervalSeconds: z
              .intersection(
                IntegerSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The interval (in seconds) between each EXT-X-PROGRAM-DATE-TIME tag\ninserted into manifests. Additionally, when an interval is specified\nID3Timed Metadata messages will be generated every 5 seconds using the\ningest time of the content.\nIf the interval is not specified, or set to 0, then\nno EXT-X-PROGRAM-DATE-TIME tags will be inserted into manifests and no\nID3Timed Metadata messages will be generated. Note that irrespective\nof this parameter, if any ID3 Timed Metadata is found in HTTP Live Streaming (HLS) input,\nit will be passed through to HLS output.\n',
                  }),
              )
              .exactOptional(),
            SegmentDurationSeconds: z
              .intersection(
                IntegerSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Duration (in seconds) of each fragment. Actual fragments will be\nrounded to the nearest multiple of the source fragment duration.\n',
                  }),
              )
              .exactOptional(),
            StreamSelection: z.intersection(StreamSelectionSchema, z.any()).exactOptional(),
            UseAudioRenditionGroup: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'When enabled, audio streams will be placed in rendition groups in the output.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'An HTTP Live Streaming (HLS) packaging configuration.' })
          .exactOptional(),
        manifestName: z
          .string()
          .meta({
            description: 'A short string that will be appended to the end of the Endpoint URL.',
          })
          .exactOptional(),
        mssPackage: z
          .object({
            Encryption: z.intersection(MssEncryptionSchema, z.any()).exactOptional(),
            ManifestWindowSeconds: z
              .intersection(
                IntegerSchema,
                z
                  .any()
                  .meta({
                    description: 'The time window (in seconds) contained in each manifest.',
                  }),
              )
              .exactOptional(),
            SegmentDurationSeconds: z
              .intersection(
                IntegerSchema,
                z.any().meta({ description: 'The duration (in seconds) of each segment.' }),
              )
              .exactOptional(),
            StreamSelection: z.intersection(StreamSelectionSchema, z.any()).exactOptional(),
          })
          .meta({ description: 'A Microsoft Smooth Streaming (MSS) packaging configuration.' })
          .exactOptional(),
        origination: z
          .enum(['ALLOW', 'DENY'])
          .meta({
            description:
              'Control whether origination of video is allowed for this OriginEndpoint. If set to ALLOW, the OriginEndpoint\nmay by requested, pursuant to any other form of access control. If set to DENY, the OriginEndpoint may not be\nrequested. This can be helpful for Live to VOD harvesting, or for temporarily disabling origination\n',
          })
          .exactOptional(),
        startoverWindowSeconds: z
          .int()
          .meta({
            description:
              'Maximum duration (in seconds) of content to retain for startover playback.\nIf not specified, startover playback will be disabled for the OriginEndpoint.\n',
          })
          .exactOptional(),
        timeDelaySeconds: z
          .int()
          .meta({
            description:
              'Amount of delay (in seconds) to enforce on the playback of live content.\nIf not specified, there will be no time delay in effect for the OriginEndpoint.\n',
          })
          .exactOptional(),
        whitelist: z
          .array(StringSchema)
          .meta({
            description:
              'A list of source IP CIDR blocks that will be allowed to access the OriginEndpoint.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateOriginEndpointResponseSchema),
  deleteOriginEndpointsId: oc
    .route({
      method: 'DELETE',
      path: '/origin_endpoints/{id}',
      description: 'Deletes an existing OriginEndpoint.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(z.object({ id: z.string() }))
    .output(DeleteOriginEndpointResponseSchema),
  getHarvestJobsId: oc
    .route({
      method: 'GET',
      path: '/harvest_jobs/{id}',
      description: 'Gets details about an existing HarvestJob.',
      successDescription: 'Success',
    })
    .input(z.object({ id: z.string() }))
    .output(DescribeHarvestJobResponseSchema),
  getTagsResourceArn: oc
    .route({ method: 'GET', path: '/tags/{resource-arn}', successDescription: 'Success' })
    .input(z.object({ 'resource-arn': z.string() }))
    .output(ListTagsForResourceResponseSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags/{resource-arn}',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        'resource-arn': z.string(),
        tags: z.record(z.string(), StringSchema).meta({ description: '' }),
      }),
    ),
  putChannelsIdCredentials: oc
    .route({
      method: 'PUT',
      path: '/channels/{id}/credentials',
      description:
        "Changes the Channel's first IngestEndpoint's username and password. WARNING - This API is deprecated. Please use RotateIngestEndpointCredentials instead",
      deprecated: true,
      successDescription: 'Success',
    })
    .input(z.object({ id: z.string() }))
    .output(RotateChannelCredentialsResponseSchema),
  putChannelsIdIngestEndpointsIngestEndpointIdCredentials: oc
    .route({
      method: 'PUT',
      path: '/channels/{id}/ingest_endpoints/{ingest_endpoint_id}/credentials',
      description:
        "Rotate the IngestEndpoint's username and password, as specified by the IngestEndpoint's id.",
      successDescription: 'Success',
    })
    .input(z.object({ id: z.string(), ingest_endpoint_id: z.string() }))
    .output(RotateIngestEndpointCredentialsResponseSchema),
  deleteTagsResourceArnTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/tags/{resource-arn}#tagKeys',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      z.object({
        'resource-arn': z.string(),
        tagKeys: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(StringSchema),
        ),
      }),
    ),
}
