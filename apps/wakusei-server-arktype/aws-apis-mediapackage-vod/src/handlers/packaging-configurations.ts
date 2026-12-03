import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .output(CreatePackagingConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPackagingConfigurationsId = os
  .route({
    method: 'GET',
    path: '/packaging_configurations/{id}',
    description: 'Returns a description of a MediaPackage VOD PackagingConfiguration resource.',
    successDescription: 'Success',
  })
  .input(type({ id: type('string') }))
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
  .input(type({ id: type('string') }))
  .output(DeletePackagingConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
