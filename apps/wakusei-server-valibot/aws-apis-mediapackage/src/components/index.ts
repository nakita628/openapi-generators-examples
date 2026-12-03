import * as v from 'valibot'

export const StringSchema = v.string()

export type StringSchema = v.InferOutput<typeof StringSchema>

export const EgressAccessLogsSchema = v.pipe(
  v.partial(
    v.object({
      LogGroupName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Customize the log group name.')),
      ]),
    }),
  ),
  v.description('Configure egress access logging.'),
)

export type EgressAccessLogsSchema = v.InferOutput<typeof EgressAccessLogsSchema>

export const IngestEndpointSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The system generated unique identifier for the IngestEndpoint'),
        ),
      ]),
      Password: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The system generated password for ingest authentication.')),
      ]),
      Url: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ingest URL to which the source stream should be sent.')),
      ]),
      Username: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The system generated username for ingest authentication.')),
      ]),
    }),
  ),
  v.description('An endpoint for ingesting source content for a Channel.'),
)

export type IngestEndpointSchema = v.InferOutput<typeof IngestEndpointSchema>

export const ListOfIngestEndpointSchema = v.array(IngestEndpointSchema)

export type ListOfIngestEndpointSchema = v.InferOutput<typeof ListOfIngestEndpointSchema>

export const HlsIngestSchema = v.pipe(
  v.partial(
    v.object({
      IngestEndpoints: v.intersect([
        ListOfIngestEndpointSchema,
        v.pipe(
          v.any(),
          v.description('A list of endpoints to which the source stream should be sent.'),
        ),
      ]),
    }),
  ),
  v.description('An HTTP Live Streaming (HLS) ingest resource configuration.'),
)

export type HlsIngestSchema = v.InferOutput<typeof HlsIngestSchema>

export const IngressAccessLogsSchema = v.pipe(
  v.partial(
    v.object({
      LogGroupName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Customize the log group name.')),
      ]),
    }),
  ),
  v.description('Configure ingress access logging.'),
)

export type IngressAccessLogsSchema = v.InferOutput<typeof IngressAccessLogsSchema>

export const TagsSchema = v.pipe(
  v.record(v.string(), StringSchema),
  v.description('A collection of tags associated with a resource'),
)

export type TagsSchema = v.InferOutput<typeof TagsSchema>

export const ConfigureLogsResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) assigned to the Channel.')),
    ]),
    CreatedAt: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The date and time the Channel was created.')),
    ]),
    Description: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('A short text description of the Channel.')),
    ]),
    EgressAccessLogs: v.intersect([EgressAccessLogsSchema, v.any()]),
    HlsIngest: v.intersect([HlsIngestSchema, v.any()]),
    Id: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID of the Channel.'))]),
    IngressAccessLogs: v.intersect([IngressAccessLogsSchema, v.any()]),
    Tags: v.intersect([TagsSchema, v.any()]),
  }),
)

export type ConfigureLogsResponseSchema = v.InferOutput<typeof ConfigureLogsResponseSchema>

export const UnprocessableEntityExceptionSchema = v.any()

export type UnprocessableEntityExceptionSchema = v.InferOutput<
  typeof UnprocessableEntityExceptionSchema
>

export const InternalServerErrorExceptionSchema = v.any()

export type InternalServerErrorExceptionSchema = v.InferOutput<
  typeof InternalServerErrorExceptionSchema
>

export const ForbiddenExceptionSchema = v.any()

export type ForbiddenExceptionSchema = v.InferOutput<typeof ForbiddenExceptionSchema>

export const NotFoundExceptionSchema = v.any()

export type NotFoundExceptionSchema = v.InferOutput<typeof NotFoundExceptionSchema>

export const ServiceUnavailableExceptionSchema = v.any()

export type ServiceUnavailableExceptionSchema = v.InferOutput<
  typeof ServiceUnavailableExceptionSchema
>

export const TooManyRequestsExceptionSchema = v.any()

export type TooManyRequestsExceptionSchema = v.InferOutput<typeof TooManyRequestsExceptionSchema>

export const CreateChannelResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) assigned to the Channel.')),
    ]),
    CreatedAt: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The date and time the Channel was created.')),
    ]),
    Description: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('A short text description of the Channel.')),
    ]),
    EgressAccessLogs: v.intersect([EgressAccessLogsSchema, v.any()]),
    HlsIngest: v.intersect([HlsIngestSchema, v.any()]),
    Id: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID of the Channel.'))]),
    IngressAccessLogs: v.intersect([IngressAccessLogsSchema, v.any()]),
    Tags: v.intersect([TagsSchema, v.any()]),
  }),
)

export type CreateChannelResponseSchema = v.InferOutput<typeof CreateChannelResponseSchema>

export const S3DestinationSchema = v.pipe(
  v.object({
    BucketName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The name of an S3 bucket within which harvested content will be exported\n'),
      ),
    ]),
    ManifestKey: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The key in the specified S3 bucket where the harvested top-level manifest will be placed.\n',
        ),
      ),
    ]),
    RoleArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The IAM role used to write to the specified S3 bucket\n')),
    ]),
  }),
  v.description(
    'Configuration parameters for where in an S3 bucket to place the harvested content\n',
  ),
)

export type S3DestinationSchema = v.InferOutput<typeof S3DestinationSchema>

export const StatusSchema = v.picklist(['IN_PROGRESS', 'SUCCEEDED', 'FAILED'])

export type StatusSchema = v.InferOutput<typeof StatusSchema>

export const CreateHarvestJobResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) assigned to the HarvestJob.\n'),
      ),
    ]),
    ChannelId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The ID of the Channel that the HarvestJob will harvest from.\n'),
      ),
    ]),
    CreatedAt: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The date and time the HarvestJob was submitted.\n')),
    ]),
    EndTime: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The end of the time-window which will be harvested.\n')),
    ]),
    Id: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the HarvestJob. The ID must be unique within the region\nand it cannot be changed after the HarvestJob is submitted.\n',
        ),
      ),
    ]),
    OriginEndpointId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the OriginEndpoint that the HarvestJob will harvest from.\nThis cannot be changed after the HarvestJob is submitted.\n',
        ),
      ),
    ]),
    S3Destination: v.intersect([S3DestinationSchema, v.any()]),
    StartTime: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The start of the time-window which will be harvested.\n')),
    ]),
    Status: v.intersect([
      StatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'The current status of the HarvestJob. Consider setting up a CloudWatch Event to listen for\nHarvestJobs as they succeed or fail. In the event of failure, the CloudWatch Event will\ninclude an explanation of why the HarvestJob failed.\n',
        ),
      ),
    ]),
  }),
)

export type CreateHarvestJobResponseSchema = v.InferOutput<typeof CreateHarvestJobResponseSchema>

export const AuthorizationSchema = v.pipe(
  v.object({
    CdnIdentifierSecret: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) for the secret in Secrets Manager that your Content Distribution Network (CDN) uses for authorization to access your endpoint.\n',
        ),
      ),
    ]),
    SecretsRoleArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) for the IAM role that allows MediaPackage to communicate with AWS Secrets Manager.\n',
        ),
      ),
    ]),
  }),
  v.description('CDN Authorization credentials'),
)

export type AuthorizationSchema = v.InferOutput<typeof AuthorizationSchema>

export const CmafEncryptionMethodSchema = v.pipe(
  v.picklist(['SAMPLE_AES', 'AES_CTR']),
  v.description('The encryption method to use.'),
)

export type CmafEncryptionMethodSchema = v.InferOutput<typeof CmafEncryptionMethodSchema>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type IntegerSchema = v.InferOutput<typeof IntegerSchema>

export const PresetSpeke20AudioSchema = v.picklist([
  'PRESET-AUDIO-1',
  'PRESET-AUDIO-2',
  'PRESET-AUDIO-3',
  'SHARED',
  'UNENCRYPTED',
])

export type PresetSpeke20AudioSchema = v.InferOutput<typeof PresetSpeke20AudioSchema>

export const PresetSpeke20VideoSchema = v.picklist([
  'PRESET-VIDEO-1',
  'PRESET-VIDEO-2',
  'PRESET-VIDEO-3',
  'PRESET-VIDEO-4',
  'PRESET-VIDEO-5',
  'PRESET-VIDEO-6',
  'PRESET-VIDEO-7',
  'PRESET-VIDEO-8',
  'SHARED',
  'UNENCRYPTED',
])

export type PresetSpeke20VideoSchema = v.InferOutput<typeof PresetSpeke20VideoSchema>

export const EncryptionContractConfigurationSchema = v.pipe(
  v.object({
    PresetSpeke20Audio: v.intersect([
      PresetSpeke20AudioSchema,
      v.pipe(v.any(), v.description('A collection of audio encryption presets.')),
    ]),
    PresetSpeke20Video: v.intersect([
      PresetSpeke20VideoSchema,
      v.pipe(v.any(), v.description('A collection of video encryption presets.')),
    ]),
  }),
  v.description(
    'Use encryptionContractConfiguration to configure one or more content encryption keys for your endpoints that use SPEKE 2.0. \nThe encryption contract defines which content keys are used to encrypt the audio and video tracks in your stream. \nTo configure the encryption contract, specify which audio and video encryption presets to use.\nNote the following considerations when using encryptionContractConfiguration:\nencryptionContractConfiguration can be used for DASH or CMAF endpoints that use SPEKE 2.0. SPEKE 2.0 relies on the CPIX 2.3 specification.\nYou must disable key rotation for this endpoint by setting keyRotationIntervalSeconds to 0.\n',
  ),
)

export type EncryptionContractConfigurationSchema = v.InferOutput<
  typeof EncryptionContractConfigurationSchema
>

export const ListOfStringSchema = v.array(StringSchema)

export type ListOfStringSchema = v.InferOutput<typeof ListOfStringSchema>

export const SpekeKeyProviderSchema = v.pipe(
  v.object({
    CertificateArn: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An Amazon Resource Name (ARN) of a Certificate Manager certificate\nthat MediaPackage will use for enforcing secure end-to-end data\ntransfer with the key provider service.\n',
          ),
        ),
      ]),
    ),
    EncryptionContractConfiguration: v.optional(
      v.intersect([EncryptionContractConfigurationSchema, v.any()]),
    ),
    ResourceId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The resource ID to include in key requests.')),
    ]),
    RoleArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An Amazon Resource Name (ARN) of an IAM role that AWS Elemental\nMediaPackage will assume when accessing the key provider service.\n',
        ),
      ),
    ]),
    SystemIds: v.intersect([
      ListOfStringSchema,
      v.pipe(v.any(), v.description('The system IDs to include in key requests.')),
    ]),
    Url: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The URL of the external key provider service.')),
    ]),
  }),
  v.description(
    'A configuration for accessing an external Secure Packager and Encoder Key Exchange (SPEKE) service that will provide encryption keys.',
  ),
)

export type SpekeKeyProviderSchema = v.InferOutput<typeof SpekeKeyProviderSchema>

export const CmafEncryptionSchema = v.pipe(
  v.object({
    ConstantInitializationVector: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "An optional 128-bit, 16-byte hex value represented by a 32-character string, used in conjunction with the key for encrypting blocks. If you don't specify a value, then MediaPackage creates the constant initialization vector (IV).",
          ),
        ),
      ]),
    ),
    EncryptionMethod: v.optional(v.intersect([CmafEncryptionMethodSchema, v.any()])),
    KeyRotationIntervalSeconds: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('Time (in seconds) between each encryption key rotation.')),
      ]),
    ),
    SpekeKeyProvider: v.intersect([SpekeKeyProviderSchema, v.any()]),
  }),
  v.description('A Common Media Application Format (CMAF) encryption configuration.'),
)

export type CmafEncryptionSchema = v.InferOutput<typeof CmafEncryptionSchema>

export const AdMarkersSchema = v.picklist(['NONE', 'SCTE35_ENHANCED', 'PASSTHROUGH', 'DATERANGE'])

export type AdMarkersSchema = v.InferOutput<typeof AdMarkersSchema>

export const BooleanSchema = v.boolean()

export type BooleanSchema = v.InferOutput<typeof BooleanSchema>

export const PlaylistTypeSchema = v.picklist(['NONE', 'EVENT', 'VOD'])

export type PlaylistTypeSchema = v.InferOutput<typeof PlaylistTypeSchema>

export const AdTriggersElementSchema = v.picklist([
  'SPLICE_INSERT',
  'BREAK',
  'PROVIDER_ADVERTISEMENT',
  'DISTRIBUTOR_ADVERTISEMENT',
  'PROVIDER_PLACEMENT_OPPORTUNITY',
  'DISTRIBUTOR_PLACEMENT_OPPORTUNITY',
  'PROVIDER_OVERLAY_PLACEMENT_OPPORTUNITY',
  'DISTRIBUTOR_OVERLAY_PLACEMENT_OPPORTUNITY',
])

export type AdTriggersElementSchema = v.InferOutput<typeof AdTriggersElementSchema>

export const AdTriggersSchema = v.pipe(
  v.array(AdTriggersElementSchema),
  v.description(
    'A list of SCTE-35 message types that are treated as ad markers in the output.  If empty, no\nad markers are output.  Specify multiple items to create ad markers for all of the included\nmessage types.\n',
  ),
)

export type AdTriggersSchema = v.InferOutput<typeof AdTriggersSchema>

export const AdsOnDeliveryRestrictionsSchema = v.pipe(
  v.picklist(['NONE', 'RESTRICTED', 'UNRESTRICTED', 'BOTH']),
  v.description(
    'This setting allows the delivery restriction flags on SCTE-35 segmentation descriptors to\ndetermine whether a message signals an ad.  Choosing "NONE" means no SCTE-35 messages become\nads.  Choosing "RESTRICTED" means SCTE-35 messages of the types specified in AdTriggers that\ncontain delivery restrictions will be treated as ads.  Choosing "UNRESTRICTED" means SCTE-35\nmessages of the types specified in AdTriggers that do not contain delivery restrictions will\nbe treated as ads.  Choosing "BOTH" means all SCTE-35 messages of the types specified in\nAdTriggers will be treated as ads.  Note that Splice Insert messages do not have these flags\nand are always treated as ads if specified in AdTriggers.\n',
  ),
)

export type AdsOnDeliveryRestrictionsSchema = v.InferOutput<typeof AdsOnDeliveryRestrictionsSchema>

export const HlsManifestSchema = v.pipe(
  v.object({
    AdMarkers: v.optional(
      v.intersect([
        AdMarkersSchema,
        v.pipe(
          v.any(),
          v.description(
            'This setting controls how ad markers are included in the packaged OriginEndpoint.\n"NONE" will omit all SCTE-35 ad markers from the output.\n"PASSTHROUGH" causes the manifest to contain a copy of the SCTE-35 ad\nmarkers (comments) taken directly from the input HTTP Live Streaming (HLS) manifest.\n"SCTE35_ENHANCED" generates ad markers and blackout tags based on SCTE-35\nmessages in the input source.\n"DATERANGE" inserts EXT-X-DATERANGE tags to signal ad and program transition events \nin HLS and CMAF manifests. For this option, you must set a programDateTimeIntervalSeconds value \nthat is greater than 0.\n',
          ),
        ),
      ]),
    ),
    Id: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the manifest. The ID must be unique within the OriginEndpoint and it cannot be changed after it is created.',
        ),
      ),
    ]),
    IncludeIframeOnlyStream: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('When enabled, an I-Frame only stream will be included in the output.'),
        ),
      ]),
    ),
    ManifestName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional short string appended to the end of the OriginEndpoint URL. If not specified, defaults to the manifestName for the OriginEndpoint.',
          ),
        ),
      ]),
    ),
    PlaylistType: v.optional(
      v.intersect([
        PlaylistTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The HTTP Live Streaming (HLS) playlist type.\nWhen either "EVENT" or "VOD" is specified, a corresponding EXT-X-PLAYLIST-TYPE\nentry will be included in the media playlist.\n',
          ),
        ),
      ]),
    ),
    PlaylistWindowSeconds: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('Time window (in seconds) contained in each parent manifest.'),
        ),
      ]),
    ),
    ProgramDateTimeIntervalSeconds: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The interval (in seconds) between each EXT-X-PROGRAM-DATE-TIME tag\ninserted into manifests. Additionally, when an interval is specified\nID3Timed Metadata messages will be generated every 5 seconds using the\ningest time of the content.\nIf the interval is not specified, or set to 0, then\nno EXT-X-PROGRAM-DATE-TIME tags will be inserted into manifests and no\nID3Timed Metadata messages will be generated. Note that irrespective\nof this parameter, if any ID3 Timed Metadata is found in HTTP Live Streaming (HLS) input,\nit will be passed through to HLS output.\n',
          ),
        ),
      ]),
    ),
    Url: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The URL of the packaged OriginEndpoint for consumption.')),
      ]),
    ),
    AdTriggers: v.optional(v.intersect([AdTriggersSchema, v.any()])),
    AdsOnDeliveryRestrictions: v.optional(v.intersect([AdsOnDeliveryRestrictionsSchema, v.any()])),
  }),
  v.description('A HTTP Live Streaming (HLS) manifest configuration.'),
)

export type HlsManifestSchema = v.InferOutput<typeof HlsManifestSchema>

export const ListOfHlsManifestSchema = v.array(HlsManifestSchema)

export type ListOfHlsManifestSchema = v.InferOutput<typeof ListOfHlsManifestSchema>

export const StreamOrderSchema = v.picklist([
  'ORIGINAL',
  'VIDEO_BITRATE_ASCENDING',
  'VIDEO_BITRATE_DESCENDING',
])

export type StreamOrderSchema = v.InferOutput<typeof StreamOrderSchema>

export const StreamSelectionSchema = v.pipe(
  v.partial(
    v.object({
      MaxVideoBitsPerSecond: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The maximum video bitrate (bps) to include in output.')),
      ]),
      MinVideoBitsPerSecond: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The minimum video bitrate (bps) to include in output.')),
      ]),
      StreamOrder: v.intersect([
        StreamOrderSchema,
        v.pipe(
          v.any(),
          v.description('A directive that determines the order of streams in the output.'),
        ),
      ]),
    }),
  ),
  v.description('A StreamSelection configuration.'),
)

export type StreamSelectionSchema = v.InferOutput<typeof StreamSelectionSchema>

export const CmafPackageSchema = v.pipe(
  v.partial(
    v.object({
      Encryption: v.intersect([CmafEncryptionSchema, v.any()]),
      HlsManifests: v.intersect([
        ListOfHlsManifestSchema,
        v.pipe(v.any(), v.description('A list of HLS manifest configurations')),
      ]),
      SegmentDurationSeconds: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Duration (in seconds) of each segment. Actual segments will be\nrounded to the nearest multiple of the source segment duration.\n',
          ),
        ),
      ]),
      SegmentPrefix: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional custom string that is prepended to the name of each segment. If not specified, it defaults to the ChannelId.',
          ),
        ),
      ]),
      StreamSelection: v.intersect([StreamSelectionSchema, v.any()]),
    }),
  ),
  v.description('A Common Media Application Format (CMAF) packaging configuration.'),
)

export type CmafPackageSchema = v.InferOutput<typeof CmafPackageSchema>

export const DashEncryptionSchema = v.pipe(
  v.object({
    KeyRotationIntervalSeconds: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('Time (in seconds) between each encryption key rotation.')),
      ]),
    ),
    SpekeKeyProvider: v.intersect([SpekeKeyProviderSchema, v.any()]),
  }),
  v.description('A Dynamic Adaptive Streaming over HTTP (DASH) encryption configuration.'),
)

export type DashEncryptionSchema = v.InferOutput<typeof DashEncryptionSchema>

export const ManifestLayoutSchema = v.picklist(['FULL', 'COMPACT'])

export type ManifestLayoutSchema = v.InferOutput<typeof ManifestLayoutSchema>

export const PeriodTriggersElementSchema = v.literal('ADS')

export type PeriodTriggersElementSchema = v.InferOutput<typeof PeriodTriggersElementSchema>

export const ListOfPeriodTriggersElementSchema = v.array(PeriodTriggersElementSchema)

export type ListOfPeriodTriggersElementSchema = v.InferOutput<
  typeof ListOfPeriodTriggersElementSchema
>

export const ProfileSchema = v.picklist(['NONE', 'HBBTV_1_5', 'HYBRIDCAST', 'DVB_DASH_2014'])

export type ProfileSchema = v.InferOutput<typeof ProfileSchema>

export const SegmentTemplateFormatSchema = v.picklist([
  'NUMBER_WITH_TIMELINE',
  'TIME_WITH_TIMELINE',
  'NUMBER_WITH_DURATION',
])

export type SegmentTemplateFormatSchema = v.InferOutput<typeof SegmentTemplateFormatSchema>

export const UtcTimingSchema = v.picklist(['NONE', 'HTTP-HEAD', 'HTTP-ISO', 'HTTP-XSDATE'])

export type UtcTimingSchema = v.InferOutput<typeof UtcTimingSchema>

export const DashPackageSchema = v.pipe(
  v.partial(
    v.object({
      AdTriggers: v.intersect([AdTriggersSchema, v.any()]),
      AdsOnDeliveryRestrictions: v.intersect([AdsOnDeliveryRestrictionsSchema, v.any()]),
      Encryption: v.intersect([DashEncryptionSchema, v.any()]),
      IncludeIframeOnlyStream: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('When enabled, an I-Frame only stream will be included in the output.'),
        ),
      ]),
      ManifestLayout: v.intersect([
        ManifestLayoutSchema,
        v.pipe(
          v.any(),
          v.description(
            'Determines the position of some tags in the Media Presentation Description (MPD).  When set to FULL, elements like SegmentTemplate and ContentProtection are included in each Representation.  When set to COMPACT, duplicate elements are combined and presented at the AdaptationSet level.',
          ),
        ),
      ]),
      ManifestWindowSeconds: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('Time window (in seconds) contained in each manifest.')),
      ]),
      MinBufferTimeSeconds: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Minimum duration (in seconds) that a player will buffer media before starting the presentation.',
          ),
        ),
      ]),
      MinUpdatePeriodSeconds: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Minimum duration (in seconds) between potential changes to the Dynamic Adaptive Streaming over HTTP (DASH) Media Presentation Description (MPD).',
          ),
        ),
      ]),
      PeriodTriggers: v.intersect([
        ListOfPeriodTriggersElementSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of triggers that controls when the outgoing Dynamic Adaptive Streaming over HTTP (DASH)\nMedia Presentation Description (MPD) will be partitioned into multiple periods. If empty, the content will not\nbe partitioned into more than one period. If the list contains "ADS", new periods will be created where\nthe Channel source contains SCTE-35 ad markers.\n',
          ),
        ),
      ]),
      Profile: v.intersect([
        ProfileSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Dynamic Adaptive Streaming over HTTP (DASH) profile type.  When set to "HBBTV_1_5", HbbTV 1.5 compliant output is enabled. When set to "DVB-DASH_2014", DVB-DASH 2014 compliant output is enabled.',
          ),
        ),
      ]),
      SegmentDurationSeconds: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Duration (in seconds) of each segment. Actual segments will be\nrounded to the nearest multiple of the source segment duration.\n',
          ),
        ),
      ]),
      SegmentTemplateFormat: v.intersect([
        SegmentTemplateFormatSchema,
        v.pipe(
          v.any(),
          v.description(
            'Determines the type of SegmentTemplate included in the Media Presentation Description (MPD).  When set to NUMBER_WITH_TIMELINE, a full timeline is presented in each SegmentTemplate, with $Number$ media URLs.  When set to TIME_WITH_TIMELINE, a full timeline is presented in each SegmentTemplate, with $Time$ media URLs. When set to NUMBER_WITH_DURATION, only a duration is included in each SegmentTemplate, with $Number$ media URLs.',
          ),
        ),
      ]),
      StreamSelection: v.intersect([StreamSelectionSchema, v.any()]),
      SuggestedPresentationDelaySeconds: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('Duration (in seconds) to delay live content before presentation.'),
        ),
      ]),
      UtcTiming: v.intersect([
        UtcTimingSchema,
        v.pipe(
          v.any(),
          v.description(
            'Determines the type of UTCTiming included in the Media Presentation Description (MPD)',
          ),
        ),
      ]),
      UtcTimingUri: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the value attribute of the UTCTiming field when utcTiming is set to HTTP-ISO, HTTP-HEAD or HTTP-XSDATE',
          ),
        ),
      ]),
    }),
  ),
  v.description('A Dynamic Adaptive Streaming over HTTP (DASH) packaging configuration.'),
)

export type DashPackageSchema = v.InferOutput<typeof DashPackageSchema>

export const EncryptionMethodSchema = v.picklist(['AES_128', 'SAMPLE_AES'])

export type EncryptionMethodSchema = v.InferOutput<typeof EncryptionMethodSchema>

export const HlsEncryptionSchema = v.pipe(
  v.object({
    ConstantInitializationVector: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A constant initialization vector for encryption (optional).\nWhen not specified the initialization vector will be periodically rotated.\n',
          ),
        ),
      ]),
    ),
    EncryptionMethod: v.optional(
      v.intersect([
        EncryptionMethodSchema,
        v.pipe(v.any(), v.description('The encryption method to use.')),
      ]),
    ),
    KeyRotationIntervalSeconds: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('Interval (in seconds) between each encryption key rotation.'),
        ),
      ]),
    ),
    RepeatExtXKey: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('When enabled, the EXT-X-KEY tag will be repeated in output manifests.'),
        ),
      ]),
    ),
    SpekeKeyProvider: v.intersect([SpekeKeyProviderSchema, v.any()]),
  }),
  v.description('An HTTP Live Streaming (HLS) encryption configuration.'),
)

export type HlsEncryptionSchema = v.InferOutput<typeof HlsEncryptionSchema>

export const HlsPackageSchema = v.pipe(
  v.partial(
    v.object({
      AdMarkers: v.intersect([
        AdMarkersSchema,
        v.pipe(
          v.any(),
          v.description(
            'This setting controls how ad markers are included in the packaged OriginEndpoint.\n"NONE" will omit all SCTE-35 ad markers from the output.\n"PASSTHROUGH" causes the manifest to contain a copy of the SCTE-35 ad\nmarkers (comments) taken directly from the input HTTP Live Streaming (HLS) manifest.\n"SCTE35_ENHANCED" generates ad markers and blackout tags based on SCTE-35\nmessages in the input source.\n"DATERANGE" inserts EXT-X-DATERANGE tags to signal ad and program transition events \nin HLS and CMAF manifests. For this option, you must set a programDateTimeIntervalSeconds value \nthat is greater than 0.\n',
          ),
        ),
      ]),
      AdTriggers: v.intersect([AdTriggersSchema, v.any()]),
      AdsOnDeliveryRestrictions: v.intersect([AdsOnDeliveryRestrictionsSchema, v.any()]),
      Encryption: v.intersect([HlsEncryptionSchema, v.any()]),
      IncludeDvbSubtitles: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'When enabled, MediaPackage passes through digital video broadcasting (DVB) subtitles into the output.',
          ),
        ),
      ]),
      IncludeIframeOnlyStream: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('When enabled, an I-Frame only stream will be included in the output.'),
        ),
      ]),
      PlaylistType: v.intersect([
        PlaylistTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The HTTP Live Streaming (HLS) playlist type.\nWhen either "EVENT" or "VOD" is specified, a corresponding EXT-X-PLAYLIST-TYPE\nentry will be included in the media playlist.\n',
          ),
        ),
      ]),
      PlaylistWindowSeconds: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('Time window (in seconds) contained in each parent manifest.'),
        ),
      ]),
      ProgramDateTimeIntervalSeconds: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The interval (in seconds) between each EXT-X-PROGRAM-DATE-TIME tag\ninserted into manifests. Additionally, when an interval is specified\nID3Timed Metadata messages will be generated every 5 seconds using the\ningest time of the content.\nIf the interval is not specified, or set to 0, then\nno EXT-X-PROGRAM-DATE-TIME tags will be inserted into manifests and no\nID3Timed Metadata messages will be generated. Note that irrespective\nof this parameter, if any ID3 Timed Metadata is found in HTTP Live Streaming (HLS) input,\nit will be passed through to HLS output.\n',
          ),
        ),
      ]),
      SegmentDurationSeconds: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Duration (in seconds) of each fragment. Actual fragments will be\nrounded to the nearest multiple of the source fragment duration.\n',
          ),
        ),
      ]),
      StreamSelection: v.intersect([StreamSelectionSchema, v.any()]),
      UseAudioRenditionGroup: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'When enabled, audio streams will be placed in rendition groups in the output.',
          ),
        ),
      ]),
    }),
  ),
  v.description('An HTTP Live Streaming (HLS) packaging configuration.'),
)

export type HlsPackageSchema = v.InferOutput<typeof HlsPackageSchema>

export const MssEncryptionSchema = v.pipe(
  v.object({ SpekeKeyProvider: v.intersect([SpekeKeyProviderSchema, v.any()]) }),
  v.description('A Microsoft Smooth Streaming (MSS) encryption configuration.'),
)

export type MssEncryptionSchema = v.InferOutput<typeof MssEncryptionSchema>

export const MssPackageSchema = v.pipe(
  v.partial(
    v.object({
      Encryption: v.intersect([MssEncryptionSchema, v.any()]),
      ManifestWindowSeconds: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The time window (in seconds) contained in each manifest.')),
      ]),
      SegmentDurationSeconds: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The duration (in seconds) of each segment.')),
      ]),
      StreamSelection: v.intersect([StreamSelectionSchema, v.any()]),
    }),
  ),
  v.description('A Microsoft Smooth Streaming (MSS) packaging configuration.'),
)

export type MssPackageSchema = v.InferOutput<typeof MssPackageSchema>

export const OriginationSchema = v.picklist(['ALLOW', 'DENY'])

export type OriginationSchema = v.InferOutput<typeof OriginationSchema>

export const CreateOriginEndpointResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) assigned to the OriginEndpoint.'),
      ),
    ]),
    Authorization: v.intersect([AuthorizationSchema, v.any()]),
    ChannelId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The ID of the Channel the OriginEndpoint is associated with.'),
      ),
    ]),
    CmafPackage: v.intersect([CmafPackageSchema, v.any()]),
    CreatedAt: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The date and time the OriginEndpoint was created.')),
    ]),
    DashPackage: v.intersect([DashPackageSchema, v.any()]),
    Description: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('A short text description of the OriginEndpoint.')),
    ]),
    HlsPackage: v.intersect([HlsPackageSchema, v.any()]),
    Id: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ID of the OriginEndpoint.')),
    ]),
    ManifestName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('A short string appended to the end of the OriginEndpoint URL.'),
      ),
    ]),
    MssPackage: v.intersect([MssPackageSchema, v.any()]),
    Origination: v.intersect([
      OriginationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Control whether origination of video is allowed for this OriginEndpoint. If set to ALLOW, the OriginEndpoint\nmay by requested, pursuant to any other form of access control. If set to DENY, the OriginEndpoint may not be\nrequested. This can be helpful for Live to VOD harvesting, or for temporarily disabling origination\n',
        ),
      ),
    ]),
    StartoverWindowSeconds: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'Maximum duration (seconds) of content to retain for startover playback.\nIf not specified, startover playback will be disabled for the OriginEndpoint.\n',
        ),
      ),
    ]),
    Tags: v.intersect([TagsSchema, v.any()]),
    TimeDelaySeconds: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'Amount of delay (seconds) to enforce on the playback of live content.\nIf not specified, there will be no time delay in effect for the OriginEndpoint.\n',
        ),
      ),
    ]),
    Url: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The URL of the packaged OriginEndpoint for consumption.')),
    ]),
    Whitelist: v.intersect([
      ListOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of source IP CIDR blocks that will be allowed to access the OriginEndpoint.',
        ),
      ),
    ]),
  }),
)

export type CreateOriginEndpointResponseSchema = v.InferOutput<
  typeof CreateOriginEndpointResponseSchema
>

export const HlsManifestCreateOrUpdateParametersSchema = v.pipe(
  v.object({
    AdMarkers: v.optional(
      v.intersect([
        AdMarkersSchema,
        v.pipe(
          v.any(),
          v.description(
            'This setting controls how ad markers are included in the packaged OriginEndpoint.\n"NONE" will omit all SCTE-35 ad markers from the output.\n"PASSTHROUGH" causes the manifest to contain a copy of the SCTE-35 ad\nmarkers (comments) taken directly from the input HTTP Live Streaming (HLS) manifest.\n"SCTE35_ENHANCED" generates ad markers and blackout tags based on SCTE-35\nmessages in the input source.\n"DATERANGE" inserts EXT-X-DATERANGE tags to signal ad and program transition events \nin HLS and CMAF manifests. For this option, you must set a programDateTimeIntervalSeconds value \nthat is greater than 0.\n',
          ),
        ),
      ]),
    ),
    AdTriggers: v.optional(v.intersect([AdTriggersSchema, v.any()])),
    AdsOnDeliveryRestrictions: v.optional(v.intersect([AdsOnDeliveryRestrictionsSchema, v.any()])),
    Id: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the manifest. The ID must be unique within the OriginEndpoint and it cannot be changed after it is created.',
        ),
      ),
    ]),
    IncludeIframeOnlyStream: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('When enabled, an I-Frame only stream will be included in the output.'),
        ),
      ]),
    ),
    ManifestName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional short string appended to the end of the OriginEndpoint URL. If not specified, defaults to the manifestName for the OriginEndpoint.',
          ),
        ),
      ]),
    ),
    PlaylistType: v.optional(
      v.intersect([
        PlaylistTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The HTTP Live Streaming (HLS) playlist type.\nWhen either "EVENT" or "VOD" is specified, a corresponding EXT-X-PLAYLIST-TYPE\nentry will be included in the media playlist.\n',
          ),
        ),
      ]),
    ),
    PlaylistWindowSeconds: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('Time window (in seconds) contained in each parent manifest.'),
        ),
      ]),
    ),
    ProgramDateTimeIntervalSeconds: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The interval (in seconds) between each EXT-X-PROGRAM-DATE-TIME tag\ninserted into manifests. Additionally, when an interval is specified\nID3Timed Metadata messages will be generated every 5 seconds using the\ningest time of the content.\nIf the interval is not specified, or set to 0, then\nno EXT-X-PROGRAM-DATE-TIME tags will be inserted into manifests and no\nID3Timed Metadata messages will be generated. Note that irrespective\nof this parameter, if any ID3 Timed Metadata is found in HTTP Live Streaming (HLS) input,\nit will be passed through to HLS output.\n',
          ),
        ),
      ]),
    ),
  }),
  v.description('A HTTP Live Streaming (HLS) manifest configuration.'),
)

export type HlsManifestCreateOrUpdateParametersSchema = v.InferOutput<
  typeof HlsManifestCreateOrUpdateParametersSchema
>

export const ListOfHlsManifestCreateOrUpdateParametersSchema = v.array(
  HlsManifestCreateOrUpdateParametersSchema,
)

export type ListOfHlsManifestCreateOrUpdateParametersSchema = v.InferOutput<
  typeof ListOfHlsManifestCreateOrUpdateParametersSchema
>

export const DeleteChannelResponseSchema = v.partial(v.object({}))

export type DeleteChannelResponseSchema = v.InferOutput<typeof DeleteChannelResponseSchema>

export const DeleteOriginEndpointResponseSchema = v.partial(v.object({}))

export type DeleteOriginEndpointResponseSchema = v.InferOutput<
  typeof DeleteOriginEndpointResponseSchema
>

export const DescribeChannelResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) assigned to the Channel.')),
    ]),
    CreatedAt: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The date and time the Channel was created.')),
    ]),
    Description: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('A short text description of the Channel.')),
    ]),
    EgressAccessLogs: v.intersect([EgressAccessLogsSchema, v.any()]),
    HlsIngest: v.intersect([HlsIngestSchema, v.any()]),
    Id: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID of the Channel.'))]),
    IngressAccessLogs: v.intersect([IngressAccessLogsSchema, v.any()]),
    Tags: v.intersect([TagsSchema, v.any()]),
  }),
)

export type DescribeChannelResponseSchema = v.InferOutput<typeof DescribeChannelResponseSchema>

export const DescribeHarvestJobResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) assigned to the HarvestJob.\n'),
      ),
    ]),
    ChannelId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The ID of the Channel that the HarvestJob will harvest from.\n'),
      ),
    ]),
    CreatedAt: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The date and time the HarvestJob was submitted.\n')),
    ]),
    EndTime: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The end of the time-window which will be harvested.\n')),
    ]),
    Id: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the HarvestJob. The ID must be unique within the region\nand it cannot be changed after the HarvestJob is submitted.\n',
        ),
      ),
    ]),
    OriginEndpointId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the OriginEndpoint that the HarvestJob will harvest from.\nThis cannot be changed after the HarvestJob is submitted.\n',
        ),
      ),
    ]),
    S3Destination: v.intersect([S3DestinationSchema, v.any()]),
    StartTime: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The start of the time-window which will be harvested.\n')),
    ]),
    Status: v.intersect([
      StatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'The current status of the HarvestJob. Consider setting up a CloudWatch Event to listen for\nHarvestJobs as they succeed or fail. In the event of failure, the CloudWatch Event will\ninclude an explanation of why the HarvestJob failed.\n',
        ),
      ),
    ]),
  }),
)

export type DescribeHarvestJobResponseSchema = v.InferOutput<
  typeof DescribeHarvestJobResponseSchema
>

export const DescribeOriginEndpointResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) assigned to the OriginEndpoint.'),
      ),
    ]),
    Authorization: v.intersect([AuthorizationSchema, v.any()]),
    ChannelId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The ID of the Channel the OriginEndpoint is associated with.'),
      ),
    ]),
    CmafPackage: v.intersect([CmafPackageSchema, v.any()]),
    CreatedAt: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The date and time the OriginEndpoint was created.')),
    ]),
    DashPackage: v.intersect([DashPackageSchema, v.any()]),
    Description: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('A short text description of the OriginEndpoint.')),
    ]),
    HlsPackage: v.intersect([HlsPackageSchema, v.any()]),
    Id: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ID of the OriginEndpoint.')),
    ]),
    ManifestName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('A short string appended to the end of the OriginEndpoint URL.'),
      ),
    ]),
    MssPackage: v.intersect([MssPackageSchema, v.any()]),
    Origination: v.intersect([
      OriginationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Control whether origination of video is allowed for this OriginEndpoint. If set to ALLOW, the OriginEndpoint\nmay by requested, pursuant to any other form of access control. If set to DENY, the OriginEndpoint may not be\nrequested. This can be helpful for Live to VOD harvesting, or for temporarily disabling origination\n',
        ),
      ),
    ]),
    StartoverWindowSeconds: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'Maximum duration (seconds) of content to retain for startover playback.\nIf not specified, startover playback will be disabled for the OriginEndpoint.\n',
        ),
      ),
    ]),
    Tags: v.intersect([TagsSchema, v.any()]),
    TimeDelaySeconds: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'Amount of delay (seconds) to enforce on the playback of live content.\nIf not specified, there will be no time delay in effect for the OriginEndpoint.\n',
        ),
      ),
    ]),
    Url: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The URL of the packaged OriginEndpoint for consumption.')),
    ]),
    Whitelist: v.intersect([
      ListOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of source IP CIDR blocks that will be allowed to access the OriginEndpoint.',
        ),
      ),
    ]),
  }),
)

export type DescribeOriginEndpointResponseSchema = v.InferOutput<
  typeof DescribeOriginEndpointResponseSchema
>

export const ChannelSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) assigned to the Channel.')),
      ]),
      CreatedAt: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The date and time the Channel was created.')),
      ]),
      Description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A short text description of the Channel.')),
      ]),
      EgressAccessLogs: v.intersect([EgressAccessLogsSchema, v.any()]),
      HlsIngest: v.intersect([HlsIngestSchema, v.any()]),
      Id: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID of the Channel.'))]),
      IngressAccessLogs: v.intersect([IngressAccessLogsSchema, v.any()]),
      Tags: v.intersect([TagsSchema, v.any()]),
    }),
  ),
  v.description('A Channel resource configuration.'),
)

export type ChannelSchema = v.InferOutput<typeof ChannelSchema>

export const ListOfChannelSchema = v.array(ChannelSchema)

export type ListOfChannelSchema = v.InferOutput<typeof ListOfChannelSchema>

export const ListChannelsResponseSchema = v.partial(
  v.object({
    Channels: v.intersect([
      ListOfChannelSchema,
      v.pipe(v.any(), v.description('A list of Channel records.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that can be used to resume pagination from the end of the collection.',
        ),
      ),
    ]),
  }),
)

export type ListChannelsResponseSchema = v.InferOutput<typeof ListChannelsResponseSchema>

export const HarvestJobSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) assigned to the HarvestJob.\n'),
        ),
      ]),
      ChannelId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the Channel that the HarvestJob will harvest from.\n'),
        ),
      ]),
      CreatedAt: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The date and time the HarvestJob was submitted.\n')),
      ]),
      EndTime: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The end of the time-window which will be harvested.\n')),
      ]),
      Id: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the HarvestJob. The ID must be unique within the region\nand it cannot be changed after the HarvestJob is submitted.\n',
          ),
        ),
      ]),
      OriginEndpointId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the OriginEndpoint that the HarvestJob will harvest from.\nThis cannot be changed after the HarvestJob is submitted.\n',
          ),
        ),
      ]),
      S3Destination: v.intersect([S3DestinationSchema, v.any()]),
      StartTime: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The start of the time-window which will be harvested.\n')),
      ]),
      Status: v.intersect([
        StatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current status of the HarvestJob. Consider setting up a CloudWatch Event to listen for\nHarvestJobs as they succeed or fail. In the event of failure, the CloudWatch Event will\ninclude an explanation of why the HarvestJob failed.\n',
          ),
        ),
      ]),
    }),
  ),
  v.description('A HarvestJob resource configuration'),
)

export type HarvestJobSchema = v.InferOutput<typeof HarvestJobSchema>

export const ListOfHarvestJobSchema = v.array(HarvestJobSchema)

export type ListOfHarvestJobSchema = v.InferOutput<typeof ListOfHarvestJobSchema>

export const ListHarvestJobsResponseSchema = v.partial(
  v.object({
    HarvestJobs: v.intersect([
      ListOfHarvestJobSchema,
      v.pipe(v.any(), v.description('A list of HarvestJob records.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that can be used to resume pagination from the end of the collection.',
        ),
      ),
    ]),
  }),
)

export type ListHarvestJobsResponseSchema = v.InferOutput<typeof ListHarvestJobsResponseSchema>

export const OriginEndpointSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) assigned to the OriginEndpoint.'),
        ),
      ]),
      Authorization: v.intersect([AuthorizationSchema, v.any()]),
      ChannelId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the Channel the OriginEndpoint is associated with.'),
        ),
      ]),
      CmafPackage: v.intersect([CmafPackageSchema, v.any()]),
      CreatedAt: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The date and time the OriginEndpoint was created.')),
      ]),
      DashPackage: v.intersect([DashPackageSchema, v.any()]),
      Description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A short text description of the OriginEndpoint.')),
      ]),
      HlsPackage: v.intersect([HlsPackageSchema, v.any()]),
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the OriginEndpoint.')),
      ]),
      ManifestName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('A short string appended to the end of the OriginEndpoint URL.'),
        ),
      ]),
      MssPackage: v.intersect([MssPackageSchema, v.any()]),
      Origination: v.intersect([
        OriginationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Control whether origination of video is allowed for this OriginEndpoint. If set to ALLOW, the OriginEndpoint\nmay by requested, pursuant to any other form of access control. If set to DENY, the OriginEndpoint may not be\nrequested. This can be helpful for Live to VOD harvesting, or for temporarily disabling origination\n',
          ),
        ),
      ]),
      StartoverWindowSeconds: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Maximum duration (seconds) of content to retain for startover playback.\nIf not specified, startover playback will be disabled for the OriginEndpoint.\n',
          ),
        ),
      ]),
      Tags: v.intersect([TagsSchema, v.any()]),
      TimeDelaySeconds: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Amount of delay (seconds) to enforce on the playback of live content.\nIf not specified, there will be no time delay in effect for the OriginEndpoint.\n',
          ),
        ),
      ]),
      Url: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The URL of the packaged OriginEndpoint for consumption.')),
      ]),
      Whitelist: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of source IP CIDR blocks that will be allowed to access the OriginEndpoint.',
          ),
        ),
      ]),
    }),
  ),
  v.description('An OriginEndpoint resource configuration.'),
)

export type OriginEndpointSchema = v.InferOutput<typeof OriginEndpointSchema>

export const ListOfOriginEndpointSchema = v.array(OriginEndpointSchema)

export type ListOfOriginEndpointSchema = v.InferOutput<typeof ListOfOriginEndpointSchema>

export const ListOriginEndpointsResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that can be used to resume pagination from the end of the collection.',
        ),
      ),
    ]),
    OriginEndpoints: v.intersect([
      ListOfOriginEndpointSchema,
      v.pipe(v.any(), v.description('A list of OriginEndpoint records.')),
    ]),
  }),
)

export type ListOriginEndpointsResponseSchema = v.InferOutput<
  typeof ListOriginEndpointsResponseSchema
>

export const MapOfStringSchema = v.record(v.string(), StringSchema)

export type MapOfStringSchema = v.InferOutput<typeof MapOfStringSchema>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({ Tags: v.intersect([MapOfStringSchema, v.any()]) }),
)

export type ListTagsForResourceResponseSchema = v.InferOutput<
  typeof ListTagsForResourceResponseSchema
>

export const RotateChannelCredentialsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) assigned to the Channel.')),
      ]),
      CreatedAt: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The date and time the Channel was created.')),
      ]),
      Description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A short text description of the Channel.')),
      ]),
      EgressAccessLogs: v.intersect([EgressAccessLogsSchema, v.any()]),
      HlsIngest: v.intersect([HlsIngestSchema, v.any()]),
      Id: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID of the Channel.'))]),
      IngressAccessLogs: v.intersect([IngressAccessLogsSchema, v.any()]),
      Tags: v.intersect([TagsSchema, v.any()]),
    }),
  ),
  v.metadata({ deprecated: true }),
)

export type RotateChannelCredentialsResponseSchema = v.InferOutput<
  typeof RotateChannelCredentialsResponseSchema
>

export const RotateIngestEndpointCredentialsResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) assigned to the Channel.')),
    ]),
    CreatedAt: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The date and time the Channel was created.')),
    ]),
    Description: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('A short text description of the Channel.')),
    ]),
    EgressAccessLogs: v.intersect([EgressAccessLogsSchema, v.any()]),
    HlsIngest: v.intersect([HlsIngestSchema, v.any()]),
    Id: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID of the Channel.'))]),
    IngressAccessLogs: v.intersect([IngressAccessLogsSchema, v.any()]),
    Tags: v.intersect([TagsSchema, v.any()]),
  }),
)

export type RotateIngestEndpointCredentialsResponseSchema = v.InferOutput<
  typeof RotateIngestEndpointCredentialsResponseSchema
>

export const UpdateChannelResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) assigned to the Channel.')),
    ]),
    CreatedAt: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The date and time the Channel was created.')),
    ]),
    Description: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('A short text description of the Channel.')),
    ]),
    EgressAccessLogs: v.intersect([EgressAccessLogsSchema, v.any()]),
    HlsIngest: v.intersect([HlsIngestSchema, v.any()]),
    Id: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID of the Channel.'))]),
    IngressAccessLogs: v.intersect([IngressAccessLogsSchema, v.any()]),
    Tags: v.intersect([TagsSchema, v.any()]),
  }),
)

export type UpdateChannelResponseSchema = v.InferOutput<typeof UpdateChannelResponseSchema>

export const UpdateOriginEndpointResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) assigned to the OriginEndpoint.'),
      ),
    ]),
    Authorization: v.intersect([AuthorizationSchema, v.any()]),
    ChannelId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The ID of the Channel the OriginEndpoint is associated with.'),
      ),
    ]),
    CmafPackage: v.intersect([CmafPackageSchema, v.any()]),
    CreatedAt: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The date and time the OriginEndpoint was created.')),
    ]),
    DashPackage: v.intersect([DashPackageSchema, v.any()]),
    Description: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('A short text description of the OriginEndpoint.')),
    ]),
    HlsPackage: v.intersect([HlsPackageSchema, v.any()]),
    Id: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ID of the OriginEndpoint.')),
    ]),
    ManifestName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('A short string appended to the end of the OriginEndpoint URL.'),
      ),
    ]),
    MssPackage: v.intersect([MssPackageSchema, v.any()]),
    Origination: v.intersect([
      OriginationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Control whether origination of video is allowed for this OriginEndpoint. If set to ALLOW, the OriginEndpoint\nmay by requested, pursuant to any other form of access control. If set to DENY, the OriginEndpoint may not be\nrequested. This can be helpful for Live to VOD harvesting, or for temporarily disabling origination\n',
        ),
      ),
    ]),
    StartoverWindowSeconds: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'Maximum duration (seconds) of content to retain for startover playback.\nIf not specified, startover playback will be disabled for the OriginEndpoint.\n',
        ),
      ),
    ]),
    Tags: v.intersect([TagsSchema, v.any()]),
    TimeDelaySeconds: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'Amount of delay (seconds) to enforce on the playback of live content.\nIf not specified, there will be no time delay in effect for the OriginEndpoint.\n',
        ),
      ),
    ]),
    Url: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The URL of the packaged OriginEndpoint for consumption.')),
    ]),
    Whitelist: v.intersect([
      ListOfStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of source IP CIDR blocks that will be allowed to access the OriginEndpoint.',
        ),
      ),
    ]),
  }),
)

export type UpdateOriginEndpointResponseSchema = v.InferOutput<
  typeof UpdateOriginEndpointResponseSchema
>

export const CmafPackageCreateOrUpdateParametersSchema = v.pipe(
  v.partial(
    v.object({
      Encryption: v.intersect([CmafEncryptionSchema, v.any()]),
      HlsManifests: v.intersect([
        ListOfHlsManifestCreateOrUpdateParametersSchema,
        v.pipe(v.any(), v.description('A list of HLS manifest configurations')),
      ]),
      SegmentDurationSeconds: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Duration (in seconds) of each segment. Actual segments will be\nrounded to the nearest multiple of the source segment duration.\n',
          ),
        ),
      ]),
      SegmentPrefix: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional custom string that is prepended to the name of each segment. If not specified, it defaults to the ChannelId.',
          ),
        ),
      ]),
      StreamSelection: v.intersect([StreamSelectionSchema, v.any()]),
    }),
  ),
  v.description('A Common Media Application Format (CMAF) packaging configuration.'),
)

export type CmafPackageCreateOrUpdateParametersSchema = v.InferOutput<
  typeof CmafPackageCreateOrUpdateParametersSchema
>

export const ConfigureLogsRequestSchema = v.pipe(
  v.partial(
    v.object({
      EgressAccessLogs: v.intersect([EgressAccessLogsSchema, v.any()]),
      IngressAccessLogs: v.intersect([IngressAccessLogsSchema, v.any()]),
    }),
  ),
  v.description('the option to configure log subscription.'),
)

export type ConfigureLogsRequestSchema = v.InferOutput<typeof ConfigureLogsRequestSchema>

export const CreateChannelRequestSchema = v.pipe(
  v.object({
    Description: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A short text description of the Channel.')),
      ]),
    ),
    Id: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the Channel. The ID must be unique within the region and it\ncannot be changed after a Channel is created.\n',
        ),
      ),
    ]),
    Tags: v.optional(v.intersect([TagsSchema, v.any()])),
  }),
  v.description('A new Channel configuration.'),
)

export type CreateChannelRequestSchema = v.InferOutput<typeof CreateChannelRequestSchema>

export const CreateHarvestJobRequestSchema = v.pipe(
  v.object({
    EndTime: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The end of the time-window which will be harvested\n')),
    ]),
    Id: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the HarvestJob. The ID must be unique within the region\nand it cannot be changed after the HarvestJob is submitted\n',
        ),
      ),
    ]),
    OriginEndpointId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the OriginEndpoint that the HarvestJob will harvest from.\nThis cannot be changed after the HarvestJob is submitted.\n',
        ),
      ),
    ]),
    S3Destination: v.intersect([S3DestinationSchema, v.any()]),
    StartTime: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The start of the time-window which will be harvested\n')),
    ]),
  }),
  v.description('Configuration parameters used to create a new HarvestJob.'),
)

export type CreateHarvestJobRequestSchema = v.InferOutput<typeof CreateHarvestJobRequestSchema>

export const CreateOriginEndpointRequestSchema = v.pipe(
  v.object({
    Authorization: v.optional(v.intersect([AuthorizationSchema, v.any()])),
    ChannelId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the Channel that the OriginEndpoint will be associated with.\nThis cannot be changed after the OriginEndpoint is created.\n',
        ),
      ),
    ]),
    CmafPackage: v.optional(v.intersect([CmafPackageCreateOrUpdateParametersSchema, v.any()])),
    DashPackage: v.optional(v.intersect([DashPackageSchema, v.any()])),
    Description: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A short text description of the OriginEndpoint.')),
      ]),
    ),
    HlsPackage: v.optional(v.intersect([HlsPackageSchema, v.any()])),
    Id: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the OriginEndpoint.  The ID must be unique within the region\nand it cannot be changed after the OriginEndpoint is created.\n',
        ),
      ),
    ]),
    ManifestName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A short string that will be used as the filename of the OriginEndpoint URL (defaults to "index").',
          ),
        ),
      ]),
    ),
    MssPackage: v.optional(v.intersect([MssPackageSchema, v.any()])),
    Origination: v.optional(
      v.intersect([
        OriginationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Control whether origination of video is allowed for this OriginEndpoint. If set to ALLOW, the OriginEndpoint\nmay by requested, pursuant to any other form of access control. If set to DENY, the OriginEndpoint may not be\nrequested. This can be helpful for Live to VOD harvesting, or for temporarily disabling origination\n',
          ),
        ),
      ]),
    ),
    StartoverWindowSeconds: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Maximum duration (seconds) of content to retain for startover playback.\nIf not specified, startover playback will be disabled for the OriginEndpoint.\n',
          ),
        ),
      ]),
    ),
    Tags: v.optional(v.intersect([TagsSchema, v.any()])),
    TimeDelaySeconds: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Amount of delay (seconds) to enforce on the playback of live content.\nIf not specified, there will be no time delay in effect for the OriginEndpoint.\n',
          ),
        ),
      ]),
    ),
    Whitelist: v.optional(
      v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of source IP CIDR blocks that will be allowed to access the OriginEndpoint.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Configuration parameters used to create a new OriginEndpoint.'),
)

export type CreateOriginEndpointRequestSchema = v.InferOutput<
  typeof CreateOriginEndpointRequestSchema
>

export const DeleteChannelRequestSchema = v.partial(v.object({}))

export type DeleteChannelRequestSchema = v.InferOutput<typeof DeleteChannelRequestSchema>

export const DeleteOriginEndpointRequestSchema = v.partial(v.object({}))

export type DeleteOriginEndpointRequestSchema = v.InferOutput<
  typeof DeleteOriginEndpointRequestSchema
>

export const DescribeChannelRequestSchema = v.partial(v.object({}))

export type DescribeChannelRequestSchema = v.InferOutput<typeof DescribeChannelRequestSchema>

export const DescribeHarvestJobRequestSchema = v.partial(v.object({}))

export type DescribeHarvestJobRequestSchema = v.InferOutput<typeof DescribeHarvestJobRequestSchema>

export const DescribeOriginEndpointRequestSchema = v.partial(v.object({}))

export type DescribeOriginEndpointRequestSchema = v.InferOutput<
  typeof DescribeOriginEndpointRequestSchema
>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))

export type MaxResultsSchema = v.InferOutput<typeof MaxResultsSchema>

export const ListChannelsRequestSchema = v.partial(v.object({}))

export type ListChannelsRequestSchema = v.InferOutput<typeof ListChannelsRequestSchema>

export const ListHarvestJobsRequestSchema = v.partial(v.object({}))

export type ListHarvestJobsRequestSchema = v.InferOutput<typeof ListHarvestJobsRequestSchema>

export const ListOriginEndpointsRequestSchema = v.partial(v.object({}))

export type ListOriginEndpointsRequestSchema = v.InferOutput<
  typeof ListOriginEndpointsRequestSchema
>

export const ListTagsForResourceRequestSchema = v.partial(v.object({}))

export type ListTagsForResourceRequestSchema = v.InferOutput<
  typeof ListTagsForResourceRequestSchema
>

export const RotateChannelCredentialsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ deprecated: true }),
)

export type RotateChannelCredentialsRequestSchema = v.InferOutput<
  typeof RotateChannelCredentialsRequestSchema
>

export const RotateIngestEndpointCredentialsRequestSchema = v.partial(v.object({}))

export type RotateIngestEndpointCredentialsRequestSchema = v.InferOutput<
  typeof RotateIngestEndpointCredentialsRequestSchema
>

export const TagResourceRequestSchema = v.object({
  Tags: v.intersect([MapOfStringSchema, v.any()]),
})

export type TagResourceRequestSchema = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.partial(v.object({}))

export type UntagResourceRequestSchema = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateChannelRequestSchema = v.pipe(
  v.partial(
    v.object({
      Description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A short text description of the Channel.')),
      ]),
    }),
  ),
  v.description('Configuration parameters used to update the Channel.'),
)

export type UpdateChannelRequestSchema = v.InferOutput<typeof UpdateChannelRequestSchema>

export const UpdateOriginEndpointRequestSchema = v.pipe(
  v.partial(
    v.object({
      Authorization: v.intersect([AuthorizationSchema, v.any()]),
      CmafPackage: v.intersect([CmafPackageCreateOrUpdateParametersSchema, v.any()]),
      DashPackage: v.intersect([DashPackageSchema, v.any()]),
      Description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A short text description of the OriginEndpoint.')),
      ]),
      HlsPackage: v.intersect([HlsPackageSchema, v.any()]),
      ManifestName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('A short string that will be appended to the end of the Endpoint URL.'),
        ),
      ]),
      MssPackage: v.intersect([MssPackageSchema, v.any()]),
      Origination: v.intersect([
        OriginationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Control whether origination of video is allowed for this OriginEndpoint. If set to ALLOW, the OriginEndpoint\nmay by requested, pursuant to any other form of access control. If set to DENY, the OriginEndpoint may not be\nrequested. This can be helpful for Live to VOD harvesting, or for temporarily disabling origination\n',
          ),
        ),
      ]),
      StartoverWindowSeconds: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Maximum duration (in seconds) of content to retain for startover playback.\nIf not specified, startover playback will be disabled for the OriginEndpoint.\n',
          ),
        ),
      ]),
      TimeDelaySeconds: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Amount of delay (in seconds) to enforce on the playback of live content.\nIf not specified, there will be no time delay in effect for the OriginEndpoint.\n',
          ),
        ),
      ]),
      Whitelist: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of source IP CIDR blocks that will be allowed to access the OriginEndpoint.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Configuration parameters used to update an existing OriginEndpoint.'),
)

export type UpdateOriginEndpointRequestSchema = v.InferOutput<
  typeof UpdateOriginEndpointRequestSchema
>
