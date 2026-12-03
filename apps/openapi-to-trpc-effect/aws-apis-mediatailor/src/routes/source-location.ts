import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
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
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ LiveSourceName: Schema.String, SourceLocationName: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeLiveSourceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourceLocationSourceLocationNameLiveSourceLiveSourceName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          LiveSourceName: Schema.String,
          SourceLocationName: Schema.String,
          HttpPackageConfigurations: Schema.Array(HttpPackageConfigurationSchema).annotate({
            description: "The VOD source's HTTP package configuration settings.",
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateLiveSourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourceLocationSourceLocationNameLiveSourceLiveSourceName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          LiveSourceName: Schema.String,
          SourceLocationName: Schema.String,
          HttpPackageConfigurations: Schema.Array(HttpPackageConfigurationSchema).annotate({
            description: "The VOD source's HTTP package configuration settings.",
          }),
          tags: Schema.optionalKey(
            Schema.Record(Schema.String, StringSchema).annotate({
              description:
                'The tags to assign to the live source. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateLiveSourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourceLocationSourceLocationNameLiveSourceLiveSourceName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ LiveSourceName: Schema.String, SourceLocationName: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteLiveSourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourceLocationSourceLocationName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ SourceLocationName: Schema.String })))
    .output(Schema.toStandardSchemaV1(DescribeSourceLocationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourceLocationSourceLocationName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          SourceLocationName: Schema.String,
          AccessConfiguration: Schema.optionalKey(
            Schema.Struct({
              AccessType: Schema.optionalKey(
                (() => {
                  const M0 = AccessTypeSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '<p>The type of authentication used to access content from <code>HttpConfiguration::BaseUrl</code> on your source location. Accepted value: <code>S3_SIGV4</code>.</p> <p> <code>S3_SIGV4</code> - AWS Signature Version 4 authentication for Amazon S3 hosted virtual-style access. If your source location base URL is an Amazon S3 bucket, MediaTailor can use AWS Signature Version 4 (SigV4) authentication to access the bucket where your source content is stored. Your MediaTailor source location baseURL must follow the S3 virtual hosted-style request URL format. For example, https://bucket-name.s3.Region.amazonaws.com/key-name.</p> <p>Before you can use <code>S3_SIGV4</code>, you must meet these requirements:</p> <p>• You must allow MediaTailor to access your S3 bucket by granting mediatailor.amazonaws.com principal access in IAM. For information about configuring access in IAM, see Access management in the IAM User Guide.</p> <p>• The mediatailor.amazonaws.com service principal must have permissions to read all top level manifests referenced by the VodSource packaging configurations.</p> <p>• The caller of the API must have s3:GetObject IAM permissions to read all top level manifests referenced by your MediaTailor VodSource packaging configurations.</p>',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              SecretsManagerAccessTokenConfiguration: Schema.optionalKey(
                (() => {
                  const M0 = SecretsManagerAccessTokenConfigurationSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'AWS Secrets Manager access token configuration parameters.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({ description: 'Access configuration parameters.' }),
          ),
          DefaultSegmentDeliveryConfiguration: Schema.optionalKey(
            Schema.Struct({
              BaseUrl: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The hostname of the server that will be used to serve segments. This string must include the protocol, such as <b>https://</b>.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({
              description:
                "The optional configuration for a server that serves segments. Use this if you want the segment delivery server to be different from the source location server. For example, you can configure your source location server to be an origination server, such as MediaPackage, and the segment delivery server to be a content delivery network (CDN), such as CloudFront. If you don't specify a segment delivery server, then the source location server is used.",
            }),
          ),
          HttpConfiguration: Schema.Struct({
            BaseUrl: Schema.optionalKey(
              (() => {
                const M0 = StringSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    'The base URL for the source location host server. This string must include the protocol, such as <b>https://</b>.',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
          }).annotate({ description: 'The HTTP configuration for the source location.' }),
          SegmentDeliveryConfigurations: Schema.optionalKey(
            Schema.Array(SegmentDeliveryConfigurationSchema).annotate({
              description:
                'A list of the segment delivery configurations associated with this resource.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateSourceLocationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourceLocationSourceLocationName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          SourceLocationName: Schema.String,
          AccessConfiguration: Schema.optionalKey(
            Schema.Struct({
              AccessType: Schema.optionalKey(
                (() => {
                  const M0 = AccessTypeSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '<p>The type of authentication used to access content from <code>HttpConfiguration::BaseUrl</code> on your source location. Accepted value: <code>S3_SIGV4</code>.</p> <p> <code>S3_SIGV4</code> - AWS Signature Version 4 authentication for Amazon S3 hosted virtual-style access. If your source location base URL is an Amazon S3 bucket, MediaTailor can use AWS Signature Version 4 (SigV4) authentication to access the bucket where your source content is stored. Your MediaTailor source location baseURL must follow the S3 virtual hosted-style request URL format. For example, https://bucket-name.s3.Region.amazonaws.com/key-name.</p> <p>Before you can use <code>S3_SIGV4</code>, you must meet these requirements:</p> <p>• You must allow MediaTailor to access your S3 bucket by granting mediatailor.amazonaws.com principal access in IAM. For information about configuring access in IAM, see Access management in the IAM User Guide.</p> <p>• The mediatailor.amazonaws.com service principal must have permissions to read all top level manifests referenced by the VodSource packaging configurations.</p> <p>• The caller of the API must have s3:GetObject IAM permissions to read all top level manifests referenced by your MediaTailor VodSource packaging configurations.</p>',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              SecretsManagerAccessTokenConfiguration: Schema.optionalKey(
                (() => {
                  const M0 = SecretsManagerAccessTokenConfigurationSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'AWS Secrets Manager access token configuration parameters.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({ description: 'Access configuration parameters.' }),
          ),
          DefaultSegmentDeliveryConfiguration: Schema.optionalKey(
            Schema.Struct({
              BaseUrl: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The hostname of the server that will be used to serve segments. This string must include the protocol, such as <b>https://</b>.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({
              description:
                "The optional configuration for a server that serves segments. Use this if you want the segment delivery server to be different from the source location server. For example, you can configure your source location server to be an origination server, such as MediaPackage, and the segment delivery server to be a content delivery network (CDN), such as CloudFront. If you don't specify a segment delivery server, then the source location server is used.",
            }),
          ),
          HttpConfiguration: Schema.Struct({
            BaseUrl: Schema.optionalKey(
              (() => {
                const M0 = StringSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    'The base URL for the source location host server. This string must include the protocol, such as <b>https://</b>.',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
          }).annotate({ description: 'The HTTP configuration for the source location.' }),
          SegmentDeliveryConfigurations: Schema.optionalKey(
            Schema.Array(SegmentDeliveryConfigurationSchema).annotate({
              description:
                'A list of the segment delivery configurations associated with this resource.',
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Record(Schema.String, StringSchema).annotate({
              description:
                'The tags to assign to the source location. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateSourceLocationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourceLocationSourceLocationName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ SourceLocationName: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeleteSourceLocationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourceLocationSourceLocationNameVodSourceVodSourceName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ SourceLocationName: Schema.String, VodSourceName: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeVodSourceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSourceLocationSourceLocationNameVodSourceVodSourceName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          SourceLocationName: Schema.String,
          VodSourceName: Schema.String,
          HttpPackageConfigurations: Schema.Array(HttpPackageConfigurationSchema).annotate({
            description: "The VOD source's HTTP package configuration settings.",
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateVodSourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSourceLocationSourceLocationNameVodSourceVodSourceName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          SourceLocationName: Schema.String,
          VodSourceName: Schema.String,
          HttpPackageConfigurations: Schema.Array(HttpPackageConfigurationSchema).annotate({
            description: "The VOD source's HTTP package configuration settings.",
          }),
          tags: Schema.optionalKey(
            Schema.Record(Schema.String, StringSchema).annotate({
              description:
                'The tags to assign to the VOD source. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateVodSourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSourceLocationSourceLocationNameVodSourceVodSourceName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ SourceLocationName: Schema.String, VodSourceName: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteVodSourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourceLocationSourceLocationNameLiveSources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          nextToken: Schema.optionalKey(Schema.String),
          SourceLocationName: Schema.String,
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListLiveSourcesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSourceLocationSourceLocationNameVodSources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          nextToken: Schema.optionalKey(Schema.String),
          SourceLocationName: Schema.String,
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListVodSourcesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
