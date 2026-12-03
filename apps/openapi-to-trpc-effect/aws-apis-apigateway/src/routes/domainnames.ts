import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  BasePathMappingSchema,
  BasePathMappingsSchema,
  DomainNameSchema,
  DomainNamesSchema,
  ListOfEndpointTypeSchema,
  ListOfStringSchema,
  PatchOperationSchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const domainnamesRouter = t.router({
  getDomainnamesDomainNameBasepathmappings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String,
          position: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BasePathMappingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainnamesDomainNameBasepathmappings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String,
          basePath: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The base path name that callers of the API must provide as part of the URL after the domain name. This value must be unique for all of the mappings across a single API. Specify '(none)' if you do not want callers to specify a base path name after the domain name.",
            }),
          ),
          restApiId: Schema.String.annotate({
            description: 'The string identifier of the associated RestApi.',
          }),
          stage: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The name of the API's stage that you want to use for this mapping. Specify '(none)' if you want callers to explicitly specify the stage name after any base path name.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BasePathMappingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainnames: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          position: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DomainNamesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainnames: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domainName: Schema.String.annotate({
            description: 'The name of the DomainName resource.',
          }),
          certificateName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The user-friendly name of the certificate that will be used by edge-optimized endpoint for this domain name.',
            }),
          ),
          certificateBody: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '[Deprecated] The body of the server certificate that will be used by edge-optimized endpoint for this domain name provided by your certificate authority.',
            }),
          ),
          certificatePrivateKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "[Deprecated] Your edge-optimized endpoint's domain name certificate's private key.",
            }),
          ),
          certificateChain: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '[Deprecated] The intermediate certificates and optionally the root certificate, one after the other without any blank lines, used by an edge-optimized endpoint for this domain name. If you include the root certificate, your certificate chain must start with intermediate certificates and end with the root certificate. Use the intermediate certificates that were provided by your certificate authority. Do not include any intermediaries that are not in the chain of trust path.',
            }),
          ),
          certificateArn: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The reference to an AWS-managed certificate that will be used by edge-optimized endpoint for this domain name. AWS Certificate Manager is the only supported source.',
            }),
          ),
          regionalCertificateName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The user-friendly name of the certificate that will be used by regional endpoint for this domain name.',
            }),
          ),
          regionalCertificateArn: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The reference to an AWS-managed certificate that will be used by regional endpoint for this domain name. AWS Certificate Manager is the only supported source.',
            }),
          ),
          endpointConfiguration: Schema.optionalKey(
            Schema.Struct({
              types: Schema.optionalKey(
                (() => {
                  const M0 = ListOfEndpointTypeSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'A list of endpoint types of an API (RestApi) or its custom domain name (DomainName). For an edge-optimized API and its custom domain name, the endpoint type is <code>"EDGE"</code>. For a regional API and its custom domain name, the endpoint type is <code>REGIONAL</code>. For a private API, the endpoint type is <code>PRIVATE</code>.',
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
              vpcEndpointIds: Schema.optionalKey(
                (() => {
                  const M0 = ListOfStringSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'A list of VpcEndpointIds of an API (RestApi) against which to create Route53 ALIASes. It is only supported for <code>PRIVATE</code> endpoint type.',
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
                'The endpoint configuration to indicate the types of endpoints an API (RestApi) or its custom domain name (DomainName) has. ',
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Record(Schema.String, StringSchema).annotate({
              description:
                'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
            }),
          ),
          securityPolicy: Schema.optionalKey(
            Schema.Literals(['TLS_1_0', 'TLS_1_2']).annotate({
              description:
                'The Transport Layer Security (TLS) version + cipher suite for this DomainName. The valid values are <code>TLS_1_0</code> and <code>TLS_1_2</code>.',
            }),
          ),
          mutualTlsAuthentication: Schema.optionalKey(
            Schema.Struct({
              truststoreUri: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'An Amazon S3 URL that specifies the truststore for mutual TLS authentication, for example <code>s3://bucket-name/key-name</code>. The truststore can contain certificates from public or private certificate authorities. To update the truststore, upload a new version to S3, and then update your custom domain name to use the new version. To update the truststore, you must have permissions to access the S3 object.',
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
              truststoreVersion: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The version of the S3 object that contains your truststore. To specify a version, you must have versioning enabled for the S3 bucket',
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
                'The mutual TLS authentication configuration for a custom domain name. If specified, API Gateway performs two-way authentication between the client and the server. Clients must present a trusted certificate to access your API.',
            }),
          ),
          ownershipVerificationCertificateArn: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ARN of the public certificate issued by ACM to validate ownership of your custom domain. Only required when configuring mutual TLS and using an ACM imported or private CA certificate ARN as the regionalCertificateArn.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DomainNameSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainnamesDomainNameBasepathmappingsBasePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ domain_name: Schema.String, base_path: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BasePathMappingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDomainnamesDomainNameBasepathmappingsBasePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ domain_name: Schema.String, base_path: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDomainnamesDomainNameBasepathmappingsBasePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String,
          base_path: Schema.String,
          patchOperations: Schema.optionalKey(
            Schema.Array(PatchOperationSchema).annotate({
              description:
                'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BasePathMappingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainnamesDomainName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ domain_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(DomainNameSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDomainnamesDomainName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ domain_name: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDomainnamesDomainName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String,
          patchOperations: Schema.optionalKey(
            Schema.Array(PatchOperationSchema).annotate({
              description:
                'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DomainNameSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
