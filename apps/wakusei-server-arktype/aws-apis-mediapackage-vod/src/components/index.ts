import { type } from 'arktype'

export const StringSchema = type('string')

export type StringSchema = typeof StringSchema.infer

export const AuthorizationSchema = type({
  CdnIdentifierSecret: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for the secret in AWS Secrets Manager that is used for CDN authorization.',
    ),
  ),
  SecretsRoleArn: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for the IAM role that allows MediaPackage to communicate with AWS Secrets Manager.',
    ),
  ),
}).describe('CDN Authorization credentials')

export type AuthorizationSchema = typeof AuthorizationSchema.infer

export const EgressAccessLogsSchema = type({
  'LogGroupName?': type(StringSchema).and(
    type('unknown').describe('Customize the log group name.'),
  ),
}).describe('Configure egress access logging.')

export type EgressAccessLogsSchema = typeof EgressAccessLogsSchema.infer

export const TagsSchema = type({ '[string]': StringSchema }).describe(
  'A collection of tags associated with a resource',
)

export type TagsSchema = typeof TagsSchema.infer

export const ConfigureLogsResponseSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The ARN of the PackagingGroup.')),
  'Authorization?': type(AuthorizationSchema).and('unknown'),
  'CreatedAt?': type(StringSchema).and(
    type('unknown').describe('The time the PackagingGroup was created.'),
  ),
  'DomainName?': type(StringSchema).and(
    type('unknown').describe('The fully qualified domain name for Assets in the PackagingGroup.'),
  ),
  'EgressAccessLogs?': type(EgressAccessLogsSchema).and('unknown'),
  'Id?': type(StringSchema).and(type('unknown').describe('The ID of the PackagingGroup.')),
  'Tags?': type(TagsSchema).and('unknown'),
})

export type ConfigureLogsResponseSchema = typeof ConfigureLogsResponseSchema.infer

export const UnprocessableEntityExceptionSchema = type('unknown')

export type UnprocessableEntityExceptionSchema = typeof UnprocessableEntityExceptionSchema.infer

export const InternalServerErrorExceptionSchema = type('unknown')

export type InternalServerErrorExceptionSchema = typeof InternalServerErrorExceptionSchema.infer

export const ForbiddenExceptionSchema = type('unknown')

export type ForbiddenExceptionSchema = typeof ForbiddenExceptionSchema.infer

export const NotFoundExceptionSchema = type('unknown')

export type NotFoundExceptionSchema = typeof NotFoundExceptionSchema.infer

export const ServiceUnavailableExceptionSchema = type('unknown')

export type ServiceUnavailableExceptionSchema = typeof ServiceUnavailableExceptionSchema.infer

export const TooManyRequestsExceptionSchema = type('unknown')

export type TooManyRequestsExceptionSchema = typeof TooManyRequestsExceptionSchema.infer

export const EgressEndpointSchema = type({
  'PackagingConfigurationId?': type(StringSchema).and(
    type('unknown').describe('The ID of the PackagingConfiguration being applied to the Asset.'),
  ),
  'Status?': type(StringSchema).and(
    type('unknown').describe(
      "The current processing status of the asset used for the packaging configuration. The status can be either QUEUED, PROCESSING, PLAYABLE, or FAILED. Status information won't be available for most assets ingested before 2021-09-30.",
    ),
  ),
  'Url?': type(StringSchema).and(
    type('unknown').describe('The URL of the parent manifest for the repackaged Asset.'),
  ),
}).describe('The endpoint URL used to access an Asset using one PackagingConfiguration.')

export type EgressEndpointSchema = typeof EgressEndpointSchema.infer

export const ListOfEgressEndpointSchema = type(EgressEndpointSchema).array()

export type ListOfEgressEndpointSchema = typeof ListOfEgressEndpointSchema.infer

export const CreateAssetResponseSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The ARN of the Asset.')),
  'CreatedAt?': type(StringSchema).and(
    type('unknown').describe('The time the Asset was initially submitted for Ingest.'),
  ),
  'EgressEndpoints?': type(ListOfEgressEndpointSchema).and(
    type('unknown').describe('The list of egress endpoints available for the Asset.'),
  ),
  'Id?': type(StringSchema).and(type('unknown').describe('The unique identifier for the Asset.')),
  'PackagingGroupId?': type(StringSchema).and(
    type('unknown').describe('The ID of the PackagingGroup for the Asset.'),
  ),
  'ResourceId?': type(StringSchema).and(
    type('unknown').describe('The resource ID to include in SPEKE key requests.'),
  ),
  'SourceArn?': type(StringSchema).and(type('unknown').describe('ARN of the source object in S3.')),
  'SourceRoleArn?': type(StringSchema).and(
    type('unknown').describe('The IAM role_arn used to access the source S3 bucket.'),
  ),
  'Tags?': type(TagsSchema).and('unknown'),
})

export type CreateAssetResponseSchema = typeof CreateAssetResponseSchema.infer

export const PresetSpeke20AudioSchema = type(
  "'PRESET-AUDIO-1' | 'PRESET-AUDIO-2' | 'PRESET-AUDIO-3' | 'SHARED' | 'UNENCRYPTED'",
)

export type PresetSpeke20AudioSchema = typeof PresetSpeke20AudioSchema.infer

export const PresetSpeke20VideoSchema = type(
  "'PRESET-VIDEO-1' | 'PRESET-VIDEO-2' | 'PRESET-VIDEO-3' | 'PRESET-VIDEO-4' | 'PRESET-VIDEO-5' | 'PRESET-VIDEO-6' | 'PRESET-VIDEO-7' | 'PRESET-VIDEO-8' | 'SHARED' | 'UNENCRYPTED'",
)

export type PresetSpeke20VideoSchema = typeof PresetSpeke20VideoSchema.infer

export const EncryptionContractConfigurationSchema = type({
  PresetSpeke20Audio: type(PresetSpeke20AudioSchema).and(
    type('unknown').describe('A collection of audio encryption presets.'),
  ),
  PresetSpeke20Video: type(PresetSpeke20VideoSchema).and(
    type('unknown').describe('A collection of video encryption presets.'),
  ),
}).describe(
  'Use encryptionContractConfiguration to configure one or more content encryption keys for your endpoints that use SPEKE 2.0. \nThe encryption contract defines which content keys are used to encrypt the audio and video tracks in your stream. \nTo configure the encryption contract, specify which audio and video encryption presets to use.\nNote the following considerations when using encryptionContractConfiguration:\nencryptionContractConfiguration can be used for DASH endpoints that use SPEKE 2.0. SPEKE 2.0 relies on the CPIX 2.3 specification.\nYou must disable key rotation for this endpoint by setting keyRotationIntervalSeconds to 0.\n',
)

export type EncryptionContractConfigurationSchema =
  typeof EncryptionContractConfigurationSchema.infer

export const ListOfStringSchema = type(StringSchema).array()

export type ListOfStringSchema = typeof ListOfStringSchema.infer

export const SpekeKeyProviderSchema = type({
  'EncryptionContractConfiguration?': type(EncryptionContractConfigurationSchema).and('unknown'),
  RoleArn: type(StringSchema).and(
    type('unknown').describe(
      'An Amazon Resource Name (ARN) of an IAM role that AWS Elemental\nMediaPackage will assume when accessing the key provider service.\n',
    ),
  ),
  SystemIds: type(ListOfStringSchema).and(
    type('unknown').describe('The system IDs to include in key requests.'),
  ),
  Url: type(StringSchema).and(
    type('unknown').describe('The URL of the external key provider service.'),
  ),
}).describe(
  'A configuration for accessing an external Secure Packager and Encoder Key Exchange (SPEKE) service that will provide encryption keys.',
)

export type SpekeKeyProviderSchema = typeof SpekeKeyProviderSchema.infer

export const CmafEncryptionSchema = type({
  'ConstantInitializationVector?': type(StringSchema).and(
    type('unknown').describe(
      "An optional 128-bit, 16-byte hex value represented by a 32-character string, used in conjunction with the key for encrypting blocks. If you don't specify a value, then MediaPackage creates the constant initialization vector (IV).",
    ),
  ),
  SpekeKeyProvider: type(SpekeKeyProviderSchema).and('unknown'),
}).describe('A CMAF encryption configuration.')

export type CmafEncryptionSchema = typeof CmafEncryptionSchema.infer

export const AdMarkersSchema = type("'NONE' | 'SCTE35_ENHANCED' | 'PASSTHROUGH'")

export type AdMarkersSchema = typeof AdMarkersSchema.infer

export const BooleanSchema = type('boolean')

export type BooleanSchema = typeof BooleanSchema.infer

export const IntegerSchema = type('number.integer')

export type IntegerSchema = typeof IntegerSchema.infer

export const StreamOrderSchema = type(
  "'ORIGINAL' | 'VIDEO_BITRATE_ASCENDING' | 'VIDEO_BITRATE_DESCENDING'",
)

export type StreamOrderSchema = typeof StreamOrderSchema.infer

export const StreamSelectionSchema = type({
  'MaxVideoBitsPerSecond?': type(IntegerSchema).and(
    type('unknown').describe('The maximum video bitrate (bps) to include in output.'),
  ),
  'MinVideoBitsPerSecond?': type(IntegerSchema).and(
    type('unknown').describe('The minimum video bitrate (bps) to include in output.'),
  ),
  'StreamOrder?': type(StreamOrderSchema).and(
    type('unknown').describe('A directive that determines the order of streams in the output.'),
  ),
}).describe('A StreamSelection configuration.')

export type StreamSelectionSchema = typeof StreamSelectionSchema.infer

export const HlsManifestSchema = type({
  'AdMarkers?': type(AdMarkersSchema).and(
    type('unknown').describe(
      'This setting controls how ad markers are included in the packaged OriginEndpoint.\n"NONE" will omit all SCTE-35 ad markers from the output.\n"PASSTHROUGH" causes the manifest to contain a copy of the SCTE-35 ad\nmarkers (comments) taken directly from the input HTTP Live Streaming (HLS) manifest.\n"SCTE35_ENHANCED" generates ad markers and blackout tags based on SCTE-35\nmessages in the input source.\n',
    ),
  ),
  'IncludeIframeOnlyStream?': type(BooleanSchema).and(
    type('unknown').describe(
      'When enabled, an I-Frame only stream will be included in the output.',
    ),
  ),
  'ManifestName?': type(StringSchema).and(
    type('unknown').describe('An optional string to include in the name of the manifest.'),
  ),
  'ProgramDateTimeIntervalSeconds?': type(IntegerSchema).and(
    type('unknown').describe(
      'The interval (in seconds) between each EXT-X-PROGRAM-DATE-TIME tag\ninserted into manifests. Additionally, when an interval is specified\nID3Timed Metadata messages will be generated every 5 seconds using the\ningest time of the content.\nIf the interval is not specified, or set to 0, then\nno EXT-X-PROGRAM-DATE-TIME tags will be inserted into manifests and no\nID3Timed Metadata messages will be generated. Note that irrespective\nof this parameter, if any ID3 Timed Metadata is found in HTTP Live Streaming (HLS) input,\nit will be passed through to HLS output.\n',
    ),
  ),
  'RepeatExtXKey?': type(BooleanSchema).and(
    type('unknown').describe(
      'When enabled, the EXT-X-KEY tag will be repeated in output manifests.',
    ),
  ),
  'StreamSelection?': type(StreamSelectionSchema).and('unknown'),
}).describe('An HTTP Live Streaming (HLS) manifest configuration.')

export type HlsManifestSchema = typeof HlsManifestSchema.infer

export const ListOfHlsManifestSchema = type(HlsManifestSchema).array()

export type ListOfHlsManifestSchema = typeof ListOfHlsManifestSchema.infer

export const CmafPackageSchema = type({
  'Encryption?': type(CmafEncryptionSchema).and('unknown'),
  HlsManifests: type(ListOfHlsManifestSchema).and(
    type('unknown').describe('A list of HLS manifest configurations.'),
  ),
  'IncludeEncoderConfigurationInSegments?': type(BooleanSchema).and(
    type('unknown').describe(
      "When includeEncoderConfigurationInSegments is set to true, MediaPackage places your encoder's Sequence Parameter Set (SPS), Picture Parameter Set (PPS), and Video Parameter Set (VPS) metadata in every video segment instead of in the init fragment. This lets you use different SPS/PPS/VPS settings for your assets during content playback.\n",
    ),
  ),
  'SegmentDurationSeconds?': type(IntegerSchema).and(
    type('unknown').describe(
      'Duration (in seconds) of each fragment. Actual fragments will be\nrounded to the nearest multiple of the source fragment duration.\n',
    ),
  ),
}).describe('A CMAF packaging configuration.')

export type CmafPackageSchema = typeof CmafPackageSchema.infer

export const ManifestLayoutSchema = type("'FULL' | 'COMPACT'")

export type ManifestLayoutSchema = typeof ManifestLayoutSchema.infer

export const ProfileSchema = type("'NONE' | 'HBBTV_1_5'")

export type ProfileSchema = typeof ProfileSchema.infer

export const ScteMarkersSourceSchema = type("'SEGMENTS' | 'MANIFEST'")

export type ScteMarkersSourceSchema = typeof ScteMarkersSourceSchema.infer

export const DashManifestSchema = type({
  'ManifestLayout?': type(ManifestLayoutSchema).and(
    type('unknown').describe(
      'Determines the position of some tags in the Media Presentation Description (MPD).  When set to FULL, elements like SegmentTemplate and ContentProtection are included in each Representation.  When set to COMPACT, duplicate elements are combined and presented at the AdaptationSet level.',
    ),
  ),
  'ManifestName?': type(StringSchema).and(
    type('unknown').describe('An optional string to include in the name of the manifest.'),
  ),
  'MinBufferTimeSeconds?': type(IntegerSchema).and(
    type('unknown').describe(
      'Minimum duration (in seconds) that a player will buffer media before starting the presentation.',
    ),
  ),
  'Profile?': type(ProfileSchema).and(
    type('unknown').describe(
      'The Dynamic Adaptive Streaming over HTTP (DASH) profile type.  When set to "HBBTV_1_5", HbbTV 1.5 compliant output is enabled.',
    ),
  ),
  'ScteMarkersSource?': type(ScteMarkersSourceSchema).and(
    type('unknown').describe(
      'The source of scte markers used. When set to SEGMENTS, the scte markers are sourced from the segments of the ingested content. When set to MANIFEST, the scte markers are sourced from the manifest of the ingested content.',
    ),
  ),
  'StreamSelection?': type(StreamSelectionSchema).and('unknown'),
}).describe('A DASH manifest configuration.')

export type DashManifestSchema = typeof DashManifestSchema.infer

export const ListOfDashManifestSchema = type(DashManifestSchema).array()

export type ListOfDashManifestSchema = typeof ListOfDashManifestSchema.infer

export const DashEncryptionSchema = type({
  SpekeKeyProvider: type(SpekeKeyProviderSchema).and('unknown'),
}).describe('A Dynamic Adaptive Streaming over HTTP (DASH) encryption configuration.')

export type DashEncryptionSchema = typeof DashEncryptionSchema.infer

export const PeriodTriggersElementSchema = type("'ADS'")

export type PeriodTriggersElementSchema = typeof PeriodTriggersElementSchema.infer

export const ListOfPeriodTriggersElementSchema = type(PeriodTriggersElementSchema).array()

export type ListOfPeriodTriggersElementSchema = typeof ListOfPeriodTriggersElementSchema.infer

export const SegmentTemplateFormatSchema = type(
  "'NUMBER_WITH_TIMELINE' | 'TIME_WITH_TIMELINE' | 'NUMBER_WITH_DURATION'",
)

export type SegmentTemplateFormatSchema = typeof SegmentTemplateFormatSchema.infer

export const DashPackageSchema = type({
  DashManifests: type(ListOfDashManifestSchema).and(
    type('unknown').describe('A list of DASH manifest configurations.'),
  ),
  'Encryption?': type(DashEncryptionSchema).and('unknown'),
  'IncludeEncoderConfigurationInSegments?': type(BooleanSchema).and(
    type('unknown').describe(
      "When includeEncoderConfigurationInSegments is set to true, MediaPackage places your encoder's Sequence Parameter Set (SPS), Picture Parameter Set (PPS), and Video Parameter Set (VPS) metadata in every video segment instead of in the init fragment. This lets you use different SPS/PPS/VPS settings for your assets during content playback.\n",
    ),
  ),
  'IncludeIframeOnlyStream?': type(BooleanSchema).and(
    type('unknown').describe(
      'When enabled, an I-Frame only stream will be included in the output.',
    ),
  ),
  'PeriodTriggers?': type(ListOfPeriodTriggersElementSchema).and(
    type('unknown').describe(
      'A list of triggers that controls when the outgoing Dynamic Adaptive Streaming over HTTP (DASH)\nMedia Presentation Description (MPD) will be partitioned into multiple periods. If empty, the content will not\nbe partitioned into more than one period. If the list contains "ADS", new periods will be created where\nthe Asset contains SCTE-35 ad markers.\n',
    ),
  ),
  'SegmentDurationSeconds?': type(IntegerSchema).and(
    type('unknown').describe(
      'Duration (in seconds) of each segment. Actual segments will be\nrounded to the nearest multiple of the source segment duration.\n',
    ),
  ),
  'SegmentTemplateFormat?': type(SegmentTemplateFormatSchema).and(
    type('unknown').describe(
      'Determines the type of SegmentTemplate included in the Media Presentation Description (MPD).  When set to NUMBER_WITH_TIMELINE, a full timeline is presented in each SegmentTemplate, with $Number$ media URLs.  When set to TIME_WITH_TIMELINE, a full timeline is presented in each SegmentTemplate, with $Time$ media URLs. When set to NUMBER_WITH_DURATION, only a duration is included in each SegmentTemplate, with $Number$ media URLs.',
    ),
  ),
}).describe('A Dynamic Adaptive Streaming over HTTP (DASH) packaging configuration.')

export type DashPackageSchema = typeof DashPackageSchema.infer

export const EncryptionMethodSchema = type("'AES_128' | 'SAMPLE_AES'")

export type EncryptionMethodSchema = typeof EncryptionMethodSchema.infer

export const HlsEncryptionSchema = type({
  'ConstantInitializationVector?': type(StringSchema).and(
    type('unknown').describe(
      'A constant initialization vector for encryption (optional).\nWhen not specified the initialization vector will be periodically rotated.\n',
    ),
  ),
  'EncryptionMethod?': type(EncryptionMethodSchema).and(
    type('unknown').describe('The encryption method to use.'),
  ),
  SpekeKeyProvider: type(SpekeKeyProviderSchema).and('unknown'),
}).describe('An HTTP Live Streaming (HLS) encryption configuration.')

export type HlsEncryptionSchema = typeof HlsEncryptionSchema.infer

export const HlsPackageSchema = type({
  'Encryption?': type(HlsEncryptionSchema).and('unknown'),
  HlsManifests: type(ListOfHlsManifestSchema).and(
    type('unknown').describe('A list of HLS manifest configurations.'),
  ),
  'IncludeDvbSubtitles?': type(BooleanSchema).and(
    type('unknown').describe(
      'When enabled, MediaPackage passes through digital video broadcasting (DVB) subtitles into the output.',
    ),
  ),
  'SegmentDurationSeconds?': type(IntegerSchema).and(
    type('unknown').describe(
      'Duration (in seconds) of each fragment. Actual fragments will be\nrounded to the nearest multiple of the source fragment duration.\n',
    ),
  ),
  'UseAudioRenditionGroup?': type(BooleanSchema).and(
    type('unknown').describe(
      'When enabled, audio streams will be placed in rendition groups in the output.',
    ),
  ),
}).describe('An HTTP Live Streaming (HLS) packaging configuration.')

export type HlsPackageSchema = typeof HlsPackageSchema.infer

export const MssEncryptionSchema = type({
  SpekeKeyProvider: type(SpekeKeyProviderSchema).and('unknown'),
}).describe('A Microsoft Smooth Streaming (MSS) encryption configuration.')

export type MssEncryptionSchema = typeof MssEncryptionSchema.infer

export const MssManifestSchema = type({
  'ManifestName?': type(StringSchema).and(
    type('unknown').describe('An optional string to include in the name of the manifest.'),
  ),
  'StreamSelection?': type(StreamSelectionSchema).and('unknown'),
}).describe('A Microsoft Smooth Streaming (MSS) manifest configuration.')

export type MssManifestSchema = typeof MssManifestSchema.infer

export const ListOfMssManifestSchema = type(MssManifestSchema).array()

export type ListOfMssManifestSchema = typeof ListOfMssManifestSchema.infer

export const MssPackageSchema = type({
  'Encryption?': type(MssEncryptionSchema).and('unknown'),
  MssManifests: type(ListOfMssManifestSchema).and(
    type('unknown').describe('A list of MSS manifest configurations.'),
  ),
  'SegmentDurationSeconds?': type(IntegerSchema).and(
    type('unknown').describe('The duration (in seconds) of each segment.'),
  ),
}).describe('A Microsoft Smooth Streaming (MSS) PackagingConfiguration.')

export type MssPackageSchema = typeof MssPackageSchema.infer

export const CreatePackagingConfigurationResponseSchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the PackagingConfiguration.'),
  ),
  'CmafPackage?': type(CmafPackageSchema).and('unknown'),
  'CreatedAt?': type(StringSchema).and(
    type('unknown').describe('The time the PackagingConfiguration was created.'),
  ),
  'DashPackage?': type(DashPackageSchema).and('unknown'),
  'HlsPackage?': type(HlsPackageSchema).and('unknown'),
  'Id?': type(StringSchema).and(type('unknown').describe('The ID of the PackagingConfiguration.')),
  'MssPackage?': type(MssPackageSchema).and('unknown'),
  'PackagingGroupId?': type(StringSchema).and(
    type('unknown').describe('The ID of a PackagingGroup.'),
  ),
  'Tags?': type(TagsSchema).and('unknown'),
})

export type CreatePackagingConfigurationResponseSchema =
  typeof CreatePackagingConfigurationResponseSchema.infer

export const CreatePackagingGroupResponseSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The ARN of the PackagingGroup.')),
  'Authorization?': type(AuthorizationSchema).and('unknown'),
  'CreatedAt?': type(StringSchema).and(
    type('unknown').describe('The time the PackagingGroup was created.'),
  ),
  'DomainName?': type(StringSchema).and(
    type('unknown').describe('The fully qualified domain name for Assets in the PackagingGroup.'),
  ),
  'EgressAccessLogs?': type(EgressAccessLogsSchema).and('unknown'),
  'Id?': type(StringSchema).and(type('unknown').describe('The ID of the PackagingGroup.')),
  'Tags?': type(TagsSchema).and('unknown'),
})

export type CreatePackagingGroupResponseSchema = typeof CreatePackagingGroupResponseSchema.infer

export const DeleteAssetResponseSchema = type({})

export type DeleteAssetResponseSchema = typeof DeleteAssetResponseSchema.infer

export const DeletePackagingConfigurationResponseSchema = type({})

export type DeletePackagingConfigurationResponseSchema =
  typeof DeletePackagingConfigurationResponseSchema.infer

export const DeletePackagingGroupResponseSchema = type({})

export type DeletePackagingGroupResponseSchema = typeof DeletePackagingGroupResponseSchema.infer

export const DescribeAssetResponseSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The ARN of the Asset.')),
  'CreatedAt?': type(StringSchema).and(
    type('unknown').describe('The time the Asset was initially submitted for Ingest.'),
  ),
  'EgressEndpoints?': type(ListOfEgressEndpointSchema).and(
    type('unknown').describe('The list of egress endpoints available for the Asset.'),
  ),
  'Id?': type(StringSchema).and(type('unknown').describe('The unique identifier for the Asset.')),
  'PackagingGroupId?': type(StringSchema).and(
    type('unknown').describe('The ID of the PackagingGroup for the Asset.'),
  ),
  'ResourceId?': type(StringSchema).and(
    type('unknown').describe('The resource ID to include in SPEKE key requests.'),
  ),
  'SourceArn?': type(StringSchema).and(type('unknown').describe('ARN of the source object in S3.')),
  'SourceRoleArn?': type(StringSchema).and(
    type('unknown').describe('The IAM role_arn used to access the source S3 bucket.'),
  ),
  'Tags?': type(TagsSchema).and('unknown'),
})

export type DescribeAssetResponseSchema = typeof DescribeAssetResponseSchema.infer

export const DescribePackagingConfigurationResponseSchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the PackagingConfiguration.'),
  ),
  'CmafPackage?': type(CmafPackageSchema).and('unknown'),
  'CreatedAt?': type(StringSchema).and(
    type('unknown').describe('The time the PackagingConfiguration was created.'),
  ),
  'DashPackage?': type(DashPackageSchema).and('unknown'),
  'HlsPackage?': type(HlsPackageSchema).and('unknown'),
  'Id?': type(StringSchema).and(type('unknown').describe('The ID of the PackagingConfiguration.')),
  'MssPackage?': type(MssPackageSchema).and('unknown'),
  'PackagingGroupId?': type(StringSchema).and(
    type('unknown').describe('The ID of a PackagingGroup.'),
  ),
  'Tags?': type(TagsSchema).and('unknown'),
})

export type DescribePackagingConfigurationResponseSchema =
  typeof DescribePackagingConfigurationResponseSchema.infer

export const DescribePackagingGroupResponseSchema = type({
  'ApproximateAssetCount?': type(IntegerSchema).and(
    type('unknown').describe('The approximate asset count of the PackagingGroup.'),
  ),
  'Arn?': type(StringSchema).and(type('unknown').describe('The ARN of the PackagingGroup.')),
  'Authorization?': type(AuthorizationSchema).and('unknown'),
  'CreatedAt?': type(StringSchema).and(
    type('unknown').describe('The time the PackagingGroup was created.'),
  ),
  'DomainName?': type(StringSchema).and(
    type('unknown').describe('The fully qualified domain name for Assets in the PackagingGroup.'),
  ),
  'EgressAccessLogs?': type(EgressAccessLogsSchema).and('unknown'),
  'Id?': type(StringSchema).and(type('unknown').describe('The ID of the PackagingGroup.')),
  'Tags?': type(TagsSchema).and('unknown'),
})

export type DescribePackagingGroupResponseSchema = typeof DescribePackagingGroupResponseSchema.infer

export const AssetShallowSchema = type({
  'Arn?': type(StringSchema).and(type('unknown').describe('The ARN of the Asset.')),
  'CreatedAt?': type(StringSchema).and(
    type('unknown').describe('The time the Asset was initially submitted for Ingest.'),
  ),
  'Id?': type(StringSchema).and(type('unknown').describe('The unique identifier for the Asset.')),
  'PackagingGroupId?': type(StringSchema).and(
    type('unknown').describe('The ID of the PackagingGroup for the Asset.'),
  ),
  'ResourceId?': type(StringSchema).and(
    type('unknown').describe('The resource ID to include in SPEKE key requests.'),
  ),
  'SourceArn?': type(StringSchema).and(type('unknown').describe('ARN of the source object in S3.')),
  'SourceRoleArn?': type(StringSchema).and(
    type('unknown').describe('The IAM role ARN used to access the source S3 bucket.'),
  ),
  'Tags?': type(TagsSchema).and('unknown'),
}).describe('A MediaPackage VOD Asset resource.')

export type AssetShallowSchema = typeof AssetShallowSchema.infer

export const ListOfAssetShallowSchema = type(AssetShallowSchema).array()

export type ListOfAssetShallowSchema = typeof ListOfAssetShallowSchema.infer

export const ListAssetsResponseSchema = type({
  'Assets?': type(ListOfAssetShallowSchema).and(
    type('unknown').describe('A list of MediaPackage VOD Asset resources.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'A token that can be used to resume pagination from the end of the collection.',
    ),
  ),
})

export type ListAssetsResponseSchema = typeof ListAssetsResponseSchema.infer

export const PackagingConfigurationSchema = type({
  'Arn?': type(StringSchema).and(
    type('unknown').describe('The ARN of the PackagingConfiguration.'),
  ),
  'CmafPackage?': type(CmafPackageSchema).and('unknown'),
  'CreatedAt?': type(StringSchema).and(
    type('unknown').describe('The time the PackagingConfiguration was created.'),
  ),
  'DashPackage?': type(DashPackageSchema).and('unknown'),
  'HlsPackage?': type(HlsPackageSchema).and('unknown'),
  'Id?': type(StringSchema).and(type('unknown').describe('The ID of the PackagingConfiguration.')),
  'MssPackage?': type(MssPackageSchema).and('unknown'),
  'PackagingGroupId?': type(StringSchema).and(
    type('unknown').describe('The ID of a PackagingGroup.'),
  ),
  'Tags?': type(TagsSchema).and('unknown'),
}).describe('A MediaPackage VOD PackagingConfiguration resource.')

export type PackagingConfigurationSchema = typeof PackagingConfigurationSchema.infer

export const ListOfPackagingConfigurationSchema = type(PackagingConfigurationSchema).array()

export type ListOfPackagingConfigurationSchema = typeof ListOfPackagingConfigurationSchema.infer

export const ListPackagingConfigurationsResponseSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'A token that can be used to resume pagination from the end of the collection.',
    ),
  ),
  'PackagingConfigurations?': type(ListOfPackagingConfigurationSchema).and(
    type('unknown').describe('A list of MediaPackage VOD PackagingConfiguration resources.'),
  ),
})

export type ListPackagingConfigurationsResponseSchema =
  typeof ListPackagingConfigurationsResponseSchema.infer

export const PackagingGroupSchema = type({
  'ApproximateAssetCount?': type(IntegerSchema).and(
    type('unknown').describe('The approximate asset count of the PackagingGroup.'),
  ),
  'Arn?': type(StringSchema).and(type('unknown').describe('The ARN of the PackagingGroup.')),
  'Authorization?': type(AuthorizationSchema).and('unknown'),
  'CreatedAt?': type(StringSchema).and(
    type('unknown').describe('The time the PackagingGroup was created.'),
  ),
  'DomainName?': type(StringSchema).and(
    type('unknown').describe('The fully qualified domain name for Assets in the PackagingGroup.'),
  ),
  'EgressAccessLogs?': type(EgressAccessLogsSchema).and('unknown'),
  'Id?': type(StringSchema).and(type('unknown').describe('The ID of the PackagingGroup.')),
  'Tags?': type(TagsSchema).and('unknown'),
}).describe('A MediaPackage VOD PackagingGroup resource.')

export type PackagingGroupSchema = typeof PackagingGroupSchema.infer

export const ListOfPackagingGroupSchema = type(PackagingGroupSchema).array()

export type ListOfPackagingGroupSchema = typeof ListOfPackagingGroupSchema.infer

export const ListPackagingGroupsResponseSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'A token that can be used to resume pagination from the end of the collection.',
    ),
  ),
  'PackagingGroups?': type(ListOfPackagingGroupSchema).and(
    type('unknown').describe('A list of MediaPackage VOD PackagingGroup resources.'),
  ),
})

export type ListPackagingGroupsResponseSchema = typeof ListPackagingGroupsResponseSchema.infer

export const MapOfStringSchema = type({ '[string]': StringSchema })

export type MapOfStringSchema = typeof MapOfStringSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(MapOfStringSchema).and(
    type('unknown').describe('A collection of tags associated with a resource'),
  ),
})

export type ListTagsForResourceResponseSchema = typeof ListTagsForResourceResponseSchema.infer

export const UpdatePackagingGroupResponseSchema = type({
  'ApproximateAssetCount?': type(IntegerSchema).and(
    type('unknown').describe('The approximate asset count of the PackagingGroup.'),
  ),
  'Arn?': type(StringSchema).and(type('unknown').describe('The ARN of the PackagingGroup.')),
  'Authorization?': type(AuthorizationSchema).and('unknown'),
  'CreatedAt?': type(StringSchema).and(
    type('unknown').describe('The time the PackagingGroup was created.'),
  ),
  'DomainName?': type(StringSchema).and(
    type('unknown').describe('The fully qualified domain name for Assets in the PackagingGroup.'),
  ),
  'EgressAccessLogs?': type(EgressAccessLogsSchema).and('unknown'),
  'Id?': type(StringSchema).and(type('unknown').describe('The ID of the PackagingGroup.')),
  'Tags?': type(TagsSchema).and('unknown'),
})

export type UpdatePackagingGroupResponseSchema = typeof UpdatePackagingGroupResponseSchema.infer

export const ConfigureLogsRequestSchema = type({
  'EgressAccessLogs?': type(EgressAccessLogsSchema).and('unknown'),
}).describe('The option to configure log subscription.')

export type ConfigureLogsRequestSchema = typeof ConfigureLogsRequestSchema.infer

export const CreateAssetRequestSchema = type({
  Id: type(StringSchema).and(type('unknown').describe('The unique identifier for the Asset.')),
  PackagingGroupId: type(StringSchema).and(
    type('unknown').describe('The ID of the PackagingGroup for the Asset.'),
  ),
  'ResourceId?': type(StringSchema).and(
    type('unknown').describe('The resource ID to include in SPEKE key requests.'),
  ),
  SourceArn: type(StringSchema).and(type('unknown').describe('ARN of the source object in S3.')),
  SourceRoleArn: type(StringSchema).and(
    type('unknown').describe('The IAM role ARN used to access the source S3 bucket.'),
  ),
  'Tags?': type(TagsSchema).and('unknown'),
}).describe('A new MediaPackage VOD Asset configuration.')

export type CreateAssetRequestSchema = typeof CreateAssetRequestSchema.infer

export const CreatePackagingConfigurationRequestSchema = type({
  'CmafPackage?': type(CmafPackageSchema).and('unknown'),
  'DashPackage?': type(DashPackageSchema).and('unknown'),
  'HlsPackage?': type(HlsPackageSchema).and('unknown'),
  Id: type(StringSchema).and(type('unknown').describe('The ID of the PackagingConfiguration.')),
  'MssPackage?': type(MssPackageSchema).and('unknown'),
  PackagingGroupId: type(StringSchema).and(type('unknown').describe('The ID of a PackagingGroup.')),
  'Tags?': type(TagsSchema).and('unknown'),
}).describe('A new MediaPackage VOD PackagingConfiguration resource configuration.')

export type CreatePackagingConfigurationRequestSchema =
  typeof CreatePackagingConfigurationRequestSchema.infer

export const CreatePackagingGroupRequestSchema = type({
  'Authorization?': type(AuthorizationSchema).and('unknown'),
  'EgressAccessLogs?': type(EgressAccessLogsSchema).and('unknown'),
  Id: type(StringSchema).and(type('unknown').describe('The ID of the PackagingGroup.')),
  'Tags?': type(TagsSchema).and('unknown'),
}).describe('A new MediaPackage VOD PackagingGroup resource configuration.')

export type CreatePackagingGroupRequestSchema = typeof CreatePackagingGroupRequestSchema.infer

export const DeleteAssetRequestSchema = type({})

export type DeleteAssetRequestSchema = typeof DeleteAssetRequestSchema.infer

export const DeletePackagingConfigurationRequestSchema = type({})

export type DeletePackagingConfigurationRequestSchema =
  typeof DeletePackagingConfigurationRequestSchema.infer

export const DeletePackagingGroupRequestSchema = type({})

export type DeletePackagingGroupRequestSchema = typeof DeletePackagingGroupRequestSchema.infer

export const DescribeAssetRequestSchema = type({})

export type DescribeAssetRequestSchema = typeof DescribeAssetRequestSchema.infer

export const DescribePackagingConfigurationRequestSchema = type({})

export type DescribePackagingConfigurationRequestSchema =
  typeof DescribePackagingConfigurationRequestSchema.infer

export const DescribePackagingGroupRequestSchema = type({})

export type DescribePackagingGroupRequestSchema = typeof DescribePackagingGroupRequestSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 1000')

export type MaxResultsSchema = typeof MaxResultsSchema.infer

export const ListAssetsRequestSchema = type({})

export type ListAssetsRequestSchema = typeof ListAssetsRequestSchema.infer

export const ListPackagingConfigurationsRequestSchema = type({})

export type ListPackagingConfigurationsRequestSchema =
  typeof ListPackagingConfigurationsRequestSchema.infer

export const ListPackagingGroupsRequestSchema = type({})

export type ListPackagingGroupsRequestSchema = typeof ListPackagingGroupsRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({})

export type ListTagsForResourceRequestSchema = typeof ListTagsForResourceRequestSchema.infer

export const TagResourceRequestSchema = type({
  Tags: type(MapOfStringSchema).and(
    type('unknown').describe('A collection of tags associated with a resource'),
  ),
})

export type TagResourceRequestSchema = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({})

export type UntagResourceRequestSchema = typeof UntagResourceRequestSchema.infer

export const UpdatePackagingGroupRequestSchema = type({
  'Authorization?': type(AuthorizationSchema).and('unknown'),
}).describe('A MediaPackage VOD PackagingGroup resource configuration.')

export type UpdatePackagingGroupRequestSchema = typeof UpdatePackagingGroupRequestSchema.infer
