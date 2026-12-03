import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AccessTypeSchema,
  CreateLiveSourceResponseSchema,
  CreateSourceLocationResponseSchema,
  CreateVodSourceResponseSchema,
  DeleteLiveSourceResponseSchema,
  DeleteSourceLocationResponseSchema,
  DeleteVodSourceResponseSchema,
  DescribeLiveSourceResponseSchema,
  DescribeSourceLocationResponseSchema,
  DescribeVodSourceResponseSchema,
  HttpPackageConfigurationSchema,
  ListLiveSourcesResponseSchema,
  ListVodSourcesResponseSchema,
  SecretsManagerAccessTokenConfigurationSchema,
  SegmentDeliveryConfigurationSchema,
  StringSchema,
  UpdateLiveSourceResponseSchema,
  UpdateSourceLocationResponseSchema,
  UpdateVodSourceResponseSchema,
} from '../components'

export const getSourceLocationSourceLocationNameLiveSourceLiveSourceName = os
  .route({
    method: 'GET',
    path: '/sourceLocation/{SourceLocationName}/liveSource/{LiveSourceName}',
    description: 'The live source to describe.',
    successDescription: 'Success',
  })
  .input(type({ LiveSourceName: type('string'), SourceLocationName: type('string') }))
  .output(DescribeLiveSourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSourceLocationSourceLocationNameLiveSourceLiveSourceName = os
  .route({
    method: 'POST',
    path: '/sourceLocation/{SourceLocationName}/liveSource/{LiveSourceName}',
    description: 'The live source configuration.',
    successDescription: 'Success',
  })
  .input(
    type({
      LiveSourceName: type('string'),
      SourceLocationName: type('string'),
      HttpPackageConfigurations: type(HttpPackageConfigurationSchema)
        .array()
        .describe("The VOD source's HTTP package configuration settings."),
      'tags?': type({ '[string]': StringSchema }).describe(
        'The tags to assign to the live source. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
      ),
    }),
  )
  .output(CreateLiveSourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSourceLocationSourceLocationNameLiveSourceLiveSourceName = os
  .route({
    method: 'PUT',
    path: '/sourceLocation/{SourceLocationName}/liveSource/{LiveSourceName}',
    description: "Updates a live source's configuration.",
    successDescription: 'Success',
  })
  .input(
    type({
      LiveSourceName: type('string'),
      SourceLocationName: type('string'),
      HttpPackageConfigurations: type(HttpPackageConfigurationSchema)
        .array()
        .describe("The VOD source's HTTP package configuration settings."),
    }),
  )
  .output(UpdateLiveSourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSourceLocationSourceLocationNameLiveSourceLiveSourceName = os
  .route({
    method: 'DELETE',
    path: '/sourceLocation/{SourceLocationName}/liveSource/{LiveSourceName}',
    description: 'The live source to delete.',
    successDescription: 'Success',
  })
  .input(type({ LiveSourceName: type('string'), SourceLocationName: type('string') }))
  .output(DeleteLiveSourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourceLocationSourceLocationName = os
  .route({
    method: 'GET',
    path: '/sourceLocation/{SourceLocationName}',
    description:
      'Describes a source location. A source location is a container for sources. For more information about source locations, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-source-locations.html">Working with source locations</a> in the <i>MediaTailor User Guide</i>.',
    successDescription: 'Success',
  })
  .input(type({ SourceLocationName: type('string') }))
  .output(DescribeSourceLocationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSourceLocationSourceLocationName = os
  .route({
    method: 'POST',
    path: '/sourceLocation/{SourceLocationName}',
    description:
      'Creates a source location. A source location is a container for sources. For more information about source locations, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-source-locations.html">Working with source locations</a> in the <i>MediaTailor User Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    type({
      SourceLocationName: type('string'),
      'AccessConfiguration?': type({
        'AccessType?': type(AccessTypeSchema).and(
          type('unknown').describe(
            '<p>The type of authentication used to access content from <code>HttpConfiguration::BaseUrl</code> on your source location. Accepted value: <code>S3_SIGV4</code>.</p> <p> <code>S3_SIGV4</code> - AWS Signature Version 4 authentication for Amazon S3 hosted virtual-style access. If your source location base URL is an Amazon S3 bucket, MediaTailor can use AWS Signature Version 4 (SigV4) authentication to access the bucket where your source content is stored. Your MediaTailor source location baseURL must follow the S3 virtual hosted-style request URL format. For example, https://bucket-name.s3.Region.amazonaws.com/key-name.</p> <p>Before you can use <code>S3_SIGV4</code>, you must meet these requirements:</p> <p>• You must allow MediaTailor to access your S3 bucket by granting mediatailor.amazonaws.com principal access in IAM. For information about configuring access in IAM, see Access management in the IAM User Guide.</p> <p>• The mediatailor.amazonaws.com service principal must have permissions to read all top level manifests referenced by the VodSource packaging configurations.</p> <p>• The caller of the API must have s3:GetObject IAM permissions to read all top level manifests referenced by your MediaTailor VodSource packaging configurations.</p>',
          ),
        ),
        'SecretsManagerAccessTokenConfiguration?': type(
          SecretsManagerAccessTokenConfigurationSchema,
        ).and(
          type('unknown').describe('AWS Secrets Manager access token configuration parameters.'),
        ),
      }).describe('Access configuration parameters.'),
      'DefaultSegmentDeliveryConfiguration?': type({
        'BaseUrl?': type(StringSchema).and(
          type('unknown').describe(
            'The hostname of the server that will be used to serve segments. This string must include the protocol, such as <b>https://</b>.',
          ),
        ),
      }).describe(
        "The optional configuration for a server that serves segments. Use this if you want the segment delivery server to be different from the source location server. For example, you can configure your source location server to be an origination server, such as MediaPackage, and the segment delivery server to be a content delivery network (CDN), such as CloudFront. If you don't specify a segment delivery server, then the source location server is used.",
      ),
      HttpConfiguration: type({
        'BaseUrl?': type(StringSchema).and(
          type('unknown').describe(
            'The base URL for the source location host server. This string must include the protocol, such as <b>https://</b>.',
          ),
        ),
      }).describe('The HTTP configuration for the source location.'),
      'SegmentDeliveryConfigurations?': type(SegmentDeliveryConfigurationSchema)
        .array()
        .describe('A list of the segment delivery configurations associated with this resource.'),
      'tags?': type({ '[string]': StringSchema }).describe(
        'The tags to assign to the source location. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
      ),
    }),
  )
  .output(CreateSourceLocationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSourceLocationSourceLocationName = os
  .route({
    method: 'PUT',
    path: '/sourceLocation/{SourceLocationName}',
    description:
      'Updates a source location. A source location is a container for sources. For more information about source locations, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-source-locations.html">Working with source locations</a> in the <i>MediaTailor User Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    type({
      SourceLocationName: type('string'),
      'AccessConfiguration?': type({
        'AccessType?': type(AccessTypeSchema).and(
          type('unknown').describe(
            '<p>The type of authentication used to access content from <code>HttpConfiguration::BaseUrl</code> on your source location. Accepted value: <code>S3_SIGV4</code>.</p> <p> <code>S3_SIGV4</code> - AWS Signature Version 4 authentication for Amazon S3 hosted virtual-style access. If your source location base URL is an Amazon S3 bucket, MediaTailor can use AWS Signature Version 4 (SigV4) authentication to access the bucket where your source content is stored. Your MediaTailor source location baseURL must follow the S3 virtual hosted-style request URL format. For example, https://bucket-name.s3.Region.amazonaws.com/key-name.</p> <p>Before you can use <code>S3_SIGV4</code>, you must meet these requirements:</p> <p>• You must allow MediaTailor to access your S3 bucket by granting mediatailor.amazonaws.com principal access in IAM. For information about configuring access in IAM, see Access management in the IAM User Guide.</p> <p>• The mediatailor.amazonaws.com service principal must have permissions to read all top level manifests referenced by the VodSource packaging configurations.</p> <p>• The caller of the API must have s3:GetObject IAM permissions to read all top level manifests referenced by your MediaTailor VodSource packaging configurations.</p>',
          ),
        ),
        'SecretsManagerAccessTokenConfiguration?': type(
          SecretsManagerAccessTokenConfigurationSchema,
        ).and(
          type('unknown').describe('AWS Secrets Manager access token configuration parameters.'),
        ),
      }).describe('Access configuration parameters.'),
      'DefaultSegmentDeliveryConfiguration?': type({
        'BaseUrl?': type(StringSchema).and(
          type('unknown').describe(
            'The hostname of the server that will be used to serve segments. This string must include the protocol, such as <b>https://</b>.',
          ),
        ),
      }).describe(
        "The optional configuration for a server that serves segments. Use this if you want the segment delivery server to be different from the source location server. For example, you can configure your source location server to be an origination server, such as MediaPackage, and the segment delivery server to be a content delivery network (CDN), such as CloudFront. If you don't specify a segment delivery server, then the source location server is used.",
      ),
      HttpConfiguration: type({
        'BaseUrl?': type(StringSchema).and(
          type('unknown').describe(
            'The base URL for the source location host server. This string must include the protocol, such as <b>https://</b>.',
          ),
        ),
      }).describe('The HTTP configuration for the source location.'),
      'SegmentDeliveryConfigurations?': type(SegmentDeliveryConfigurationSchema)
        .array()
        .describe('A list of the segment delivery configurations associated with this resource.'),
    }),
  )
  .output(UpdateSourceLocationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSourceLocationSourceLocationName = os
  .route({
    method: 'DELETE',
    path: '/sourceLocation/{SourceLocationName}',
    description:
      'Deletes a source location. A source location is a container for sources. For more information about source locations, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-source-locations.html">Working with source locations</a> in the <i>MediaTailor User Guide</i>.',
    successDescription: 'Success',
  })
  .input(type({ SourceLocationName: type('string') }))
  .output(DeleteSourceLocationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourceLocationSourceLocationNameVodSourceVodSourceName = os
  .route({
    method: 'GET',
    path: '/sourceLocation/{SourceLocationName}/vodSource/{VodSourceName}',
    description:
      'Provides details about a specific video on demand (VOD) source in a specific source location.',
    successDescription: 'Success',
  })
  .input(type({ SourceLocationName: type('string'), VodSourceName: type('string') }))
  .output(DescribeVodSourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSourceLocationSourceLocationNameVodSourceVodSourceName = os
  .route({
    method: 'POST',
    path: '/sourceLocation/{SourceLocationName}/vodSource/{VodSourceName}',
    description: 'The VOD source configuration parameters.',
    successDescription: 'Success',
  })
  .input(
    type({
      SourceLocationName: type('string'),
      VodSourceName: type('string'),
      HttpPackageConfigurations: type(HttpPackageConfigurationSchema)
        .array()
        .describe("The VOD source's HTTP package configuration settings."),
      'tags?': type({ '[string]': StringSchema }).describe(
        'The tags to assign to the VOD source. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
      ),
    }),
  )
  .output(CreateVodSourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSourceLocationSourceLocationNameVodSourceVodSourceName = os
  .route({
    method: 'PUT',
    path: '/sourceLocation/{SourceLocationName}/vodSource/{VodSourceName}',
    description: "Updates a VOD source's configuration.",
    successDescription: 'Success',
  })
  .input(
    type({
      SourceLocationName: type('string'),
      VodSourceName: type('string'),
      HttpPackageConfigurations: type(HttpPackageConfigurationSchema)
        .array()
        .describe("The VOD source's HTTP package configuration settings."),
    }),
  )
  .output(UpdateVodSourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSourceLocationSourceLocationNameVodSourceVodSourceName = os
  .route({
    method: 'DELETE',
    path: '/sourceLocation/{SourceLocationName}/vodSource/{VodSourceName}',
    description: 'The video on demand (VOD) source to delete.',
    successDescription: 'Success',
  })
  .input(type({ SourceLocationName: type('string'), VodSourceName: type('string') }))
  .output(DeleteVodSourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourceLocationSourceLocationNameLiveSources = os
  .route({
    method: 'GET',
    path: '/sourceLocation/{SourceLocationName}/liveSources',
    description:
      'Lists the live sources contained in a source location. A source represents a piece of content.',
    successDescription: 'Success',
  })
  .input(
    type({
      SourceLocationName: type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'nextToken?': type('string'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListLiveSourcesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourceLocationSourceLocationNameVodSources = os
  .route({
    method: 'GET',
    path: '/sourceLocation/{SourceLocationName}/vodSources',
    description:
      'Lists the VOD sources contained in a source location. A source represents a piece of content.',
    successDescription: 'Success',
  })
  .input(
    type({
      SourceLocationName: type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'nextToken?': type('string'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListVodSourcesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
