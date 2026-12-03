import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  BooleanSchema,
  CmafEncryptionSchema,
  ConfigureLogsResponseSchema,
  CreateAssetResponseSchema,
  CreatePackagingConfigurationResponseSchema,
  CreatePackagingGroupResponseSchema,
  DashEncryptionSchema,
  DeleteAssetResponseSchema,
  DeletePackagingConfigurationResponseSchema,
  DeletePackagingGroupResponseSchema,
  DescribeAssetResponseSchema,
  DescribePackagingConfigurationResponseSchema,
  DescribePackagingGroupResponseSchema,
  HlsEncryptionSchema,
  IntegerSchema,
  ListAssetsResponseSchema,
  ListOfDashManifestSchema,
  ListOfHlsManifestSchema,
  ListOfMssManifestSchema,
  ListOfPeriodTriggersElementSchema,
  ListPackagingConfigurationsResponseSchema,
  ListPackagingGroupsResponseSchema,
  ListTagsForResourceResponseSchema,
  MssEncryptionSchema,
  SegmentTemplateFormatSchema,
  StringSchema,
  UpdatePackagingGroupResponseSchema,
} from './components'

export const contract = {
  putPackagingGroupsIdConfigureLogs: oc
    .route({
      method: 'PUT',
      path: '/packaging_groups/{id}/configure_logs',
      description: "Changes the packaging group's properities to configure log subscription",
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string'),
        'egressAccessLogs?': type({
          'LogGroupName?': type(StringSchema).and(
            type('unknown').describe('Customize the log group name.'),
          ),
        }).describe('Configure egress access logging.'),
      }),
    )
    .output(ConfigureLogsResponseSchema),
  getAssets: oc
    .route({
      method: 'GET',
      path: '/assets',
      description: 'Returns a collection of MediaPackage VOD Asset resources.',
      successDescription: 'Success',
    })
    .input(
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'nextToken?': type('string'),
        'packagingGroupId?': type('string'),
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
      }),
    )
    .output(ListAssetsResponseSchema),
  postAssets: oc
    .route({
      method: 'POST',
      path: '/assets',
      description: 'Creates a new MediaPackage VOD Asset resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').describe('The unique identifier for the Asset.'),
        packagingGroupId: type('string').describe('The ID of the PackagingGroup for the Asset.'),
        'resourceId?': type('string').describe('The resource ID to include in SPEKE key requests.'),
        sourceArn: type('string').describe('ARN of the source object in S3.'),
        sourceRoleArn: type('string').describe(
          'The IAM role ARN used to access the source S3 bucket.',
        ),
        'tags?': type({ '[string]': StringSchema }).describe(
          'A collection of tags associated with a resource',
        ),
      }),
    )
    .output(CreateAssetResponseSchema),
  getPackagingConfigurations: oc
    .route({
      method: 'GET',
      path: '/packaging_configurations',
      description: 'Returns a collection of MediaPackage VOD PackagingConfiguration resources.',
      successDescription: 'Success',
    })
    .input(
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'nextToken?': type('string'),
        'packagingGroupId?': type('string'),
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
      }),
    )
    .output(ListPackagingConfigurationsResponseSchema),
  postPackagingConfigurations: oc
    .route({
      method: 'POST',
      path: '/packaging_configurations',
      description: 'Creates a new MediaPackage VOD PackagingConfiguration resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        'cmafPackage?': type({
          'Encryption?': type(CmafEncryptionSchema).and('unknown'),
          'HlsManifests?': type(ListOfHlsManifestSchema).and(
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
        }).describe('A CMAF packaging configuration.'),
        'dashPackage?': type({
          'DashManifests?': type(ListOfDashManifestSchema).and(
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
        }).describe('A Dynamic Adaptive Streaming over HTTP (DASH) packaging configuration.'),
        'hlsPackage?': type({
          'Encryption?': type(HlsEncryptionSchema).and('unknown'),
          'HlsManifests?': type(ListOfHlsManifestSchema).and(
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
        }).describe('An HTTP Live Streaming (HLS) packaging configuration.'),
        id: type('string').describe('The ID of the PackagingConfiguration.'),
        'mssPackage?': type({
          'Encryption?': type(MssEncryptionSchema).and('unknown'),
          'MssManifests?': type(ListOfMssManifestSchema).and(
            type('unknown').describe('A list of MSS manifest configurations.'),
          ),
          'SegmentDurationSeconds?': type(IntegerSchema).and(
            type('unknown').describe('The duration (in seconds) of each segment.'),
          ),
        }).describe('A Microsoft Smooth Streaming (MSS) PackagingConfiguration.'),
        packagingGroupId: type('string').describe('The ID of a PackagingGroup.'),
        'tags?': type({ '[string]': StringSchema }).describe(
          'A collection of tags associated with a resource',
        ),
      }),
    )
    .output(CreatePackagingConfigurationResponseSchema),
  getPackagingGroups: oc
    .route({
      method: 'GET',
      path: '/packaging_groups',
      description: 'Returns a collection of MediaPackage VOD PackagingGroup resources.',
      successDescription: 'Success',
    })
    .input(
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'nextToken?': type('string'),
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
      }),
    )
    .output(ListPackagingGroupsResponseSchema),
  postPackagingGroups: oc
    .route({
      method: 'POST',
      path: '/packaging_groups',
      description: 'Creates a new MediaPackage VOD PackagingGroup resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        'authorization?': type({
          'CdnIdentifierSecret?': type(StringSchema).and(
            type('unknown').describe(
              'The Amazon Resource Name (ARN) for the secret in AWS Secrets Manager that is used for CDN authorization.',
            ),
          ),
          'SecretsRoleArn?': type(StringSchema).and(
            type('unknown').describe(
              'The Amazon Resource Name (ARN) for the IAM role that allows MediaPackage to communicate with AWS Secrets Manager.',
            ),
          ),
        }).describe('CDN Authorization credentials'),
        'egressAccessLogs?': type({
          'LogGroupName?': type(StringSchema).and(
            type('unknown').describe('Customize the log group name.'),
          ),
        }).describe('Configure egress access logging.'),
        id: type('string').describe('The ID of the PackagingGroup.'),
        'tags?': type({ '[string]': StringSchema }).describe(
          'A collection of tags associated with a resource',
        ),
      }),
    )
    .output(CreatePackagingGroupResponseSchema),
  getAssetsId: oc
    .route({
      method: 'GET',
      path: '/assets/{id}',
      description: 'Returns a description of a MediaPackage VOD Asset resource.',
      successDescription: 'Success',
    })
    .input(type({ id: type('string') }))
    .output(DescribeAssetResponseSchema),
  deleteAssetsId: oc
    .route({
      method: 'DELETE',
      path: '/assets/{id}',
      description: 'Deletes an existing MediaPackage VOD Asset resource.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(type({ id: type('string') }))
    .output(DeleteAssetResponseSchema),
  getPackagingConfigurationsId: oc
    .route({
      method: 'GET',
      path: '/packaging_configurations/{id}',
      description: 'Returns a description of a MediaPackage VOD PackagingConfiguration resource.',
      successDescription: 'Success',
    })
    .input(type({ id: type('string') }))
    .output(DescribePackagingConfigurationResponseSchema),
  deletePackagingConfigurationsId: oc
    .route({
      method: 'DELETE',
      path: '/packaging_configurations/{id}',
      description: 'Deletes a MediaPackage VOD PackagingConfiguration resource.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(type({ id: type('string') }))
    .output(DeletePackagingConfigurationResponseSchema),
  getPackagingGroupsId: oc
    .route({
      method: 'GET',
      path: '/packaging_groups/{id}',
      description: 'Returns a description of a MediaPackage VOD PackagingGroup resource.',
      successDescription: 'Success',
    })
    .input(type({ id: type('string') }))
    .output(DescribePackagingGroupResponseSchema),
  putPackagingGroupsId: oc
    .route({
      method: 'PUT',
      path: '/packaging_groups/{id}',
      description:
        "Updates a specific packaging group. You can't change the id attribute or any other system-generated attributes.",
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string'),
        'authorization?': type({
          'CdnIdentifierSecret?': type(StringSchema).and(
            type('unknown').describe(
              'The Amazon Resource Name (ARN) for the secret in AWS Secrets Manager that is used for CDN authorization.',
            ),
          ),
          'SecretsRoleArn?': type(StringSchema).and(
            type('unknown').describe(
              'The Amazon Resource Name (ARN) for the IAM role that allows MediaPackage to communicate with AWS Secrets Manager.',
            ),
          ),
        }).describe('CDN Authorization credentials'),
      }),
    )
    .output(UpdatePackagingGroupResponseSchema),
  deletePackagingGroupsId: oc
    .route({
      method: 'DELETE',
      path: '/packaging_groups/{id}',
      description: 'Deletes a MediaPackage VOD PackagingGroup resource.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(type({ id: type('string') }))
    .output(DeletePackagingGroupResponseSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{resource-arn}',
      description: 'Returns a list of the tags assigned to the specified resource.',
      successDescription: 'Success',
    })
    .input(type({ 'resource-arn': type('string') }))
    .output(ListTagsForResourceResponseSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags/{resource-arn}',
      description: 'Adds tags to the specified resource. You can specify one or more tags to add.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        'resource-arn': type('string'),
        tags: type({ '[string]': StringSchema }).describe(
          'A collection of tags associated with a resource',
        ),
      }),
    ),
  deleteTagsResourceArnTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/tags/{resource-arn}#tagKeys',
      description:
        'Removes tags from the specified resource. You can specify one or more tags to remove.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        'resource-arn': type('string'),
        tagKeys: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(StringSchema).array(),
        ),
      }),
    ),
}
