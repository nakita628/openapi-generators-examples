import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  BooleanSchema,
  CmafEncryptionSchema,
  CreatePackagingConfigurationResponseSchema,
  DashEncryptionSchema,
  DeletePackagingConfigurationResponseSchema,
  DescribePackagingConfigurationResponseSchema,
  HlsEncryptionSchema,
  IntegerSchema,
  ListOfDashManifestSchema,
  ListOfHlsManifestSchema,
  ListOfMssManifestSchema,
  ListOfPeriodTriggersElementSchema,
  ListPackagingConfigurationsResponseSchema,
  MssEncryptionSchema,
  SegmentTemplateFormatSchema,
  StringSchema,
} from '../components'

export const getPackagingConfigurations = os
  .route({
    method: 'GET',
    path: '/packaging_configurations',
    description: 'Returns a collection of MediaPackage VOD PackagingConfiguration resources.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
      ),
      nextToken: v.optional(v.string()),
      packagingGroupId: v.optional(v.string()),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
    }),
  )
  .output(ListPackagingConfigurationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPackagingConfigurations = os
  .route({
    method: 'POST',
    path: '/packaging_configurations',
    description: 'Creates a new MediaPackage VOD PackagingConfiguration resource.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      cmafPackage: v.optional(
        v.pipe(
          v.partial(
            v.object({
              Encryption: v.intersect([CmafEncryptionSchema, v.any()]),
              HlsManifests: v.intersect([
                ListOfHlsManifestSchema,
                v.pipe(v.any(), v.description('A list of HLS manifest configurations.')),
              ]),
              IncludeEncoderConfigurationInSegments: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "When includeEncoderConfigurationInSegments is set to true, MediaPackage places your encoder's Sequence Parameter Set (SPS), Picture Parameter Set (PPS), and Video Parameter Set (VPS) metadata in every video segment instead of in the init fragment. This lets you use different SPS/PPS/VPS settings for your assets during content playback.\n",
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
            }),
          ),
          v.description('A CMAF packaging configuration.'),
        ),
      ),
      dashPackage: v.optional(
        v.pipe(
          v.partial(
            v.object({
              DashManifests: v.intersect([
                ListOfDashManifestSchema,
                v.pipe(v.any(), v.description('A list of DASH manifest configurations.')),
              ]),
              Encryption: v.intersect([DashEncryptionSchema, v.any()]),
              IncludeEncoderConfigurationInSegments: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "When includeEncoderConfigurationInSegments is set to true, MediaPackage places your encoder's Sequence Parameter Set (SPS), Picture Parameter Set (PPS), and Video Parameter Set (VPS) metadata in every video segment instead of in the init fragment. This lets you use different SPS/PPS/VPS settings for your assets during content playback.\n",
                  ),
                ),
              ]),
              IncludeIframeOnlyStream: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'When enabled, an I-Frame only stream will be included in the output.',
                  ),
                ),
              ]),
              PeriodTriggers: v.intersect([
                ListOfPeriodTriggersElementSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'A list of triggers that controls when the outgoing Dynamic Adaptive Streaming over HTTP (DASH)\nMedia Presentation Description (MPD) will be partitioned into multiple periods. If empty, the content will not\nbe partitioned into more than one period. If the list contains "ADS", new periods will be created where\nthe Asset contains SCTE-35 ad markers.\n',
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
            }),
          ),
          v.description('A Dynamic Adaptive Streaming over HTTP (DASH) packaging configuration.'),
        ),
      ),
      hlsPackage: v.optional(
        v.pipe(
          v.partial(
            v.object({
              Encryption: v.intersect([HlsEncryptionSchema, v.any()]),
              HlsManifests: v.intersect([
                ListOfHlsManifestSchema,
                v.pipe(v.any(), v.description('A list of HLS manifest configurations.')),
              ]),
              IncludeDvbSubtitles: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'When enabled, MediaPackage passes through digital video broadcasting (DVB) subtitles into the output.',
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
        ),
      ),
      id: v.pipe(v.string(), v.description('The ID of the PackagingConfiguration.')),
      mssPackage: v.optional(
        v.pipe(
          v.partial(
            v.object({
              Encryption: v.intersect([MssEncryptionSchema, v.any()]),
              MssManifests: v.intersect([
                ListOfMssManifestSchema,
                v.pipe(v.any(), v.description('A list of MSS manifest configurations.')),
              ]),
              SegmentDurationSeconds: v.intersect([
                IntegerSchema,
                v.pipe(v.any(), v.description('The duration (in seconds) of each segment.')),
              ]),
            }),
          ),
          v.description('A Microsoft Smooth Streaming (MSS) PackagingConfiguration.'),
        ),
      ),
      packagingGroupId: v.pipe(v.string(), v.description('The ID of a PackagingGroup.')),
      tags: v.optional(
        v.pipe(
          v.record(v.string(), StringSchema),
          v.description('A collection of tags associated with a resource'),
        ),
      ),
    }),
  )
  .output(CreatePackagingConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPackagingConfigurationsId = os
  .route({
    method: 'GET',
    path: '/packaging_configurations/{id}',
    description: 'Returns a description of a MediaPackage VOD PackagingConfiguration resource.',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(DescribePackagingConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePackagingConfigurationsId = os
  .route({
    method: 'DELETE',
    path: '/packaging_configurations/{id}',
    description: 'Deletes a MediaPackage VOD PackagingConfiguration resource.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(DeletePackagingConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
