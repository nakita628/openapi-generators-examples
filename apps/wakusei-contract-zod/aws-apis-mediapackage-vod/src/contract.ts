import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        packagingGroupId: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
      z.object({
        id: z.string().meta({ description: 'The unique identifier for the Asset.' }),
        packagingGroupId: z
          .string()
          .meta({ description: 'The ID of the PackagingGroup for the Asset.' }),
        resourceId: z
          .string()
          .meta({ description: 'The resource ID to include in SPEKE key requests.' })
          .exactOptional(),
        sourceArn: z.string().meta({ description: 'ARN of the source object in S3.' }),
        sourceRoleArn: z
          .string()
          .meta({ description: 'The IAM role ARN used to access the source S3 bucket.' }),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'A collection of tags associated with a resource' })
          .exactOptional(),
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
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        packagingGroupId: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
      z.object({
        cmafPackage: z
          .object({
            Encryption: z.intersection(CmafEncryptionSchema, z.any()).exactOptional(),
            HlsManifests: z
              .intersection(
                ListOfHlsManifestSchema,
                z.any().meta({ description: 'A list of HLS manifest configurations.' }),
              )
              .exactOptional(),
            IncludeEncoderConfigurationInSegments: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      "When includeEncoderConfigurationInSegments is set to true, MediaPackage places your encoder's Sequence Parameter Set (SPS), Picture Parameter Set (PPS), and Video Parameter Set (VPS) metadata in every video segment instead of in the init fragment. This lets you use different SPS/PPS/VPS settings for your assets during content playback.\n",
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
          })
          .meta({ description: 'A CMAF packaging configuration.' })
          .exactOptional(),
        dashPackage: z
          .object({
            DashManifests: z
              .intersection(
                ListOfDashManifestSchema,
                z.any().meta({ description: 'A list of DASH manifest configurations.' }),
              )
              .exactOptional(),
            Encryption: z.intersection(DashEncryptionSchema, z.any()).exactOptional(),
            IncludeEncoderConfigurationInSegments: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      "When includeEncoderConfigurationInSegments is set to true, MediaPackage places your encoder's Sequence Parameter Set (SPS), Picture Parameter Set (PPS), and Video Parameter Set (VPS) metadata in every video segment instead of in the init fragment. This lets you use different SPS/PPS/VPS settings for your assets during content playback.\n",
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
            PeriodTriggers: z
              .intersection(
                ListOfPeriodTriggersElementSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A list of triggers that controls when the outgoing Dynamic Adaptive Streaming over HTTP (DASH)\nMedia Presentation Description (MPD) will be partitioned into multiple periods. If empty, the content will not\nbe partitioned into more than one period. If the list contains "ADS", new periods will be created where\nthe Asset contains SCTE-35 ad markers.\n',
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
          })
          .meta({
            description: 'A Dynamic Adaptive Streaming over HTTP (DASH) packaging configuration.',
          })
          .exactOptional(),
        hlsPackage: z
          .object({
            Encryption: z.intersection(HlsEncryptionSchema, z.any()).exactOptional(),
            HlsManifests: z
              .intersection(
                ListOfHlsManifestSchema,
                z.any().meta({ description: 'A list of HLS manifest configurations.' }),
              )
              .exactOptional(),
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
        id: z.string().meta({ description: 'The ID of the PackagingConfiguration.' }),
        mssPackage: z
          .object({
            Encryption: z.intersection(MssEncryptionSchema, z.any()).exactOptional(),
            MssManifests: z
              .intersection(
                ListOfMssManifestSchema,
                z.any().meta({ description: 'A list of MSS manifest configurations.' }),
              )
              .exactOptional(),
            SegmentDurationSeconds: z
              .intersection(
                IntegerSchema,
                z.any().meta({ description: 'The duration (in seconds) of each segment.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'A Microsoft Smooth Streaming (MSS) PackagingConfiguration.' })
          .exactOptional(),
        packagingGroupId: z.string().meta({ description: 'The ID of a PackagingGroup.' }),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'A collection of tags associated with a resource' })
          .exactOptional(),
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
    .output(ListPackagingGroupsResponseSchema),
  postPackagingGroups: oc
    .route({
      method: 'POST',
      path: '/packaging_groups',
      description: 'Creates a new MediaPackage VOD PackagingGroup resource.',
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
                      'The Amazon Resource Name (ARN) for the secret in AWS Secrets Manager that is used for CDN authorization.',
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
                      'The Amazon Resource Name (ARN) for the IAM role that allows MediaPackage to communicate with AWS Secrets Manager.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'CDN Authorization credentials' })
          .exactOptional(),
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
        id: z.string().meta({ description: 'The ID of the PackagingGroup.' }),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'A collection of tags associated with a resource' })
          .exactOptional(),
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
    .input(z.object({ id: z.string() }))
    .output(DescribeAssetResponseSchema),
  deleteAssetsId: oc
    .route({
      method: 'DELETE',
      path: '/assets/{id}',
      description: 'Deletes an existing MediaPackage VOD Asset resource.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(z.object({ id: z.string() }))
    .output(DeleteAssetResponseSchema),
  getPackagingConfigurationsId: oc
    .route({
      method: 'GET',
      path: '/packaging_configurations/{id}',
      description: 'Returns a description of a MediaPackage VOD PackagingConfiguration resource.',
      successDescription: 'Success',
    })
    .input(z.object({ id: z.string() }))
    .output(DescribePackagingConfigurationResponseSchema),
  deletePackagingConfigurationsId: oc
    .route({
      method: 'DELETE',
      path: '/packaging_configurations/{id}',
      description: 'Deletes a MediaPackage VOD PackagingConfiguration resource.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(z.object({ id: z.string() }))
    .output(DeletePackagingConfigurationResponseSchema),
  getPackagingGroupsId: oc
    .route({
      method: 'GET',
      path: '/packaging_groups/{id}',
      description: 'Returns a description of a MediaPackage VOD PackagingGroup resource.',
      successDescription: 'Success',
    })
    .input(z.object({ id: z.string() }))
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
                      'The Amazon Resource Name (ARN) for the secret in AWS Secrets Manager that is used for CDN authorization.',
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
                      'The Amazon Resource Name (ARN) for the IAM role that allows MediaPackage to communicate with AWS Secrets Manager.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'CDN Authorization credentials' })
          .exactOptional(),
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
    .input(z.object({ id: z.string() }))
    .output(DeletePackagingGroupResponseSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{resource-arn}',
      description: 'Returns a list of the tags assigned to the specified resource.',
      successDescription: 'Success',
    })
    .input(z.object({ 'resource-arn': z.string() }))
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
      z.object({
        'resource-arn': z.string(),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'A collection of tags associated with a resource' }),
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
      z.object({
        'resource-arn': z.string(),
        tagKeys: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(StringSchema),
        ),
      }),
    ),
}
