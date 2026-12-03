import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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

const t = initTRPC.create()

export const sourceLocationRouter = t.router({
  getSourceLocationSourceLocationNameLiveSourceLiveSourceName: t.procedure
    .input(z.object({ LiveSourceName: z.string(), SourceLocationName: z.string() }))
    .output(DescribeLiveSourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourceLocationSourceLocationNameLiveSourceLiveSourceName: t.procedure
    .input(
      z.object({
        LiveSourceName: z.string(),
        SourceLocationName: z.string(),
        HttpPackageConfigurations: z
          .array(HttpPackageConfigurationSchema)
          .meta({ description: "The VOD source's HTTP package configuration settings." }),
      }),
    )
    .output(UpdateLiveSourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourceLocationSourceLocationNameLiveSourceLiveSourceName: t.procedure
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
    .output(CreateLiveSourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourceLocationSourceLocationNameLiveSourceLiveSourceName: t.procedure
    .input(z.object({ LiveSourceName: z.string(), SourceLocationName: z.string() }))
    .output(DeleteLiveSourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourceLocationSourceLocationName: t.procedure
    .input(z.object({ SourceLocationName: z.string() }))
    .output(DescribeSourceLocationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourceLocationSourceLocationName: t.procedure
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
    .output(UpdateSourceLocationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourceLocationSourceLocationName: t.procedure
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
    .output(CreateSourceLocationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourceLocationSourceLocationName: t.procedure
    .input(z.object({ SourceLocationName: z.string() }))
    .output(DeleteSourceLocationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourceLocationSourceLocationNameVodSourceVodSourceName: t.procedure
    .input(z.object({ SourceLocationName: z.string(), VodSourceName: z.string() }))
    .output(DescribeVodSourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourceLocationSourceLocationNameVodSourceVodSourceName: t.procedure
    .input(
      z.object({
        SourceLocationName: z.string(),
        VodSourceName: z.string(),
        HttpPackageConfigurations: z
          .array(HttpPackageConfigurationSchema)
          .meta({ description: "The VOD source's HTTP package configuration settings." }),
      }),
    )
    .output(UpdateVodSourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourceLocationSourceLocationNameVodSourceVodSourceName: t.procedure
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
    .output(CreateVodSourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourceLocationSourceLocationNameVodSourceVodSourceName: t.procedure
    .input(z.object({ SourceLocationName: z.string(), VodSourceName: z.string() }))
    .output(DeleteVodSourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourceLocationSourceLocationNameLiveSources: t.procedure
    .input(
      z.object({
        maxResults: z.int().min(1).max(100).exactOptional(),
        nextToken: z.string().exactOptional(),
        SourceLocationName: z.string(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListLiveSourcesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourceLocationSourceLocationNameVodSources: t.procedure
    .input(
      z.object({
        maxResults: z.int().min(1).max(100).exactOptional(),
        nextToken: z.string().exactOptional(),
        SourceLocationName: z.string(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListVodSourcesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
