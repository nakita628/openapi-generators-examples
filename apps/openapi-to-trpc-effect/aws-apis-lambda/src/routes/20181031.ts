import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  AddLayerVersionPermissionResponseSchema,
  ArchitectureSchema,
  BlobSchema,
  GetLayerVersionPolicyResponseSchema,
  GetLayerVersionResponseSchema,
  ListLayerVersionsResponseSchema,
  ListLayersResponseSchema,
  PublishLayerVersionResponseSchema,
  RuntimeSchema,
  S3BucketSchema,
  S3KeySchema,
  S3ObjectVersionSchema,
} from '../components'

const t = initTRPC.create()

export const _20181031Router = t.router({
  get20181031LayersLayerNameVersionsVersionNumberPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          LayerName: Schema.String.check(
            Schema.isPattern(
              /(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 140, {
              expected: 'a string of at most 140 characters',
            }),
          ),
          VersionNumber: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetLayerVersionPolicyResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20181031LayersLayerNameVersionsVersionNumberPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          LayerName: Schema.String.check(
            Schema.isPattern(
              /(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 140, {
              expected: 'a string of at most 140 characters',
            }),
          ),
          VersionNumber: Schema.Number.check(Schema.isInt()),
          RevisionId: Schema.optionalKey(Schema.String),
          StatementId: Schema.String.check(
            Schema.isPattern(/([a-zA-Z0-9-_]+)/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({
            description:
              'An identifier that distinguishes the policy from others on the same layer version.',
          }),
          Action: Schema.String.check(
            Schema.isPattern(/lambda:GetLayerVersion/),
            Schema.makeFilter((input) => [...input].length <= 22, {
              expected: 'a string of at most 22 characters',
            }),
          ).annotate({
            description:
              'The API action that grants access to the layer. For example, <code>lambda:GetLayerVersion</code>.',
          }),
          Principal: Schema.String.check(
            Schema.isPattern(/\d{12}|\*|arn:(aws[a-zA-Z-]*):iam::\d{12}:root/),
          ).annotate({
            description:
              'An account ID, or <code>*</code> to grant layer usage permission to all accounts in an organization, or all Amazon Web Services accounts (if <code>organizationId</code> is not specified). For the last case, make sure that you really do want all Amazon Web Services accounts to have usage permission to this layer. ',
          }),
          OrganizationId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/o-[a-z0-9]{10,32}/),
              Schema.makeFilter((input) => [...input].length <= 34, {
                expected: 'a string of at most 34 characters',
              }),
            ).annotate({
              description:
                'With the principal set to <code>*</code>, grant permission to all accounts in the specified organization.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AddLayerVersionPermissionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20181031LayersLayerNameVersionsVersionNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          LayerName: Schema.String.check(
            Schema.isPattern(
              /(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 140, {
              expected: 'a string of at most 140 characters',
            }),
          ),
          VersionNumber: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetLayerVersionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20181031LayersLayerNameVersionsVersionNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          LayerName: Schema.String.check(
            Schema.isPattern(
              /(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 140, {
              expected: 'a string of at most 140 characters',
            }),
          ),
          VersionNumber: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20181031LayersFindLayerVersionArn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Arn: Schema.String.check(
            Schema.isPattern(
              /arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+:[0-9]+/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 140, {
              expected: 'a string of at most 140 characters',
            }),
          ),
          find: Schema.Literal('LayerVersion'),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetLayerVersionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20181031LayersLayerNameVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          CompatibleRuntime: Schema.optionalKey(
            Schema.Literals([
              'nodejs',
              'nodejs4.3',
              'nodejs6.10',
              'nodejs8.10',
              'nodejs10.x',
              'nodejs12.x',
              'nodejs14.x',
              'nodejs16.x',
              'java8',
              'java8.al2',
              'java11',
              'python2.7',
              'python3.6',
              'python3.7',
              'python3.8',
              'python3.9',
              'dotnetcore1.0',
              'dotnetcore2.0',
              'dotnetcore2.1',
              'dotnetcore3.1',
              'dotnet6',
              'nodejs4.3-edge',
              'go1.x',
              'ruby2.5',
              'ruby2.7',
              'provided',
              'provided.al2',
              'nodejs18.x',
              'python3.10',
              'java17',
              'ruby3.2',
              'python3.11',
            ]),
          ),
          LayerName: Schema.String.check(
            Schema.isPattern(
              /(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 140, {
              expected: 'a string of at most 140 characters',
            }),
          ),
          Marker: Schema.optionalKey(Schema.String),
          MaxItems: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(50),
            ),
          ),
          CompatibleArchitecture: Schema.optionalKey(Schema.Literals(['x86_64', 'arm64'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListLayerVersionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20181031LayersLayerNameVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          LayerName: Schema.String.check(
            Schema.isPattern(
              /(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 140, {
              expected: 'a string of at most 140 characters',
            }),
          ),
          Description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'The description of the version.' }),
          ),
          Content: Schema.Struct({
            S3Bucket: Schema.optionalKey(
              (() => {
                const M0 = S3BucketSchema
                const M1 = Schema.Unknown.annotate({
                  description: 'The Amazon S3 bucket of the layer archive.',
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
            S3Key: Schema.optionalKey(
              (() => {
                const M0 = S3KeySchema
                const M1 = Schema.Unknown.annotate({
                  description: 'The Amazon S3 key of the layer archive.',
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
            S3ObjectVersion: Schema.optionalKey(
              (() => {
                const M0 = S3ObjectVersionSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    'For versioned objects, the version of the layer archive object to use.',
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
            ZipFile: Schema.optionalKey(
              (() => {
                const M0 = BlobSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    'The base64-encoded contents of the layer archive. Amazon Web Services SDK and Amazon Web Services CLI clients handle the encoding for you.',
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
          }).annotate({
            description:
              'A ZIP archive that contains the contents of an <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html">Lambda layer</a>. You can specify either an Amazon S3 location, or upload a layer archive directly.',
          }),
          CompatibleRuntimes: Schema.optionalKey(
            Schema.Array(RuntimeSchema)
              .check(Schema.isMaxLength(15))
              .annotate({
                description:
                  '<p>A list of compatible <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html">function runtimes</a>. Used for filtering with <a>ListLayers</a> and <a>ListLayerVersions</a>.</p> <p>The following list includes deprecated runtimes. For more information, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtime-support-policy">Runtime deprecation policy</a>.</p>',
              }),
          ),
          LicenseInfo: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 512, {
                expected: 'a string of at most 512 characters',
              }),
            ).annotate({
              description:
                '<p>The layer\'s software license. It can be any of the following:</p> <ul> <li> <p>An <a href="https://spdx.org/licenses/">SPDX license identifier</a>. For example, <code>MIT</code>.</p> </li> <li> <p>The URL of a license hosted on the internet. For example, <code>https://opensource.org/licenses/MIT</code>.</p> </li> <li> <p>The full text of the license.</p> </li> </ul>',
            }),
          ),
          CompatibleArchitectures: Schema.optionalKey(
            Schema.Array(ArchitectureSchema)
              .check(Schema.isMaxLength(2))
              .annotate({
                description:
                  'A list of compatible <a href="https://docs.aws.amazon.com/lambda/latest/dg/foundation-arch.html">instruction set architectures</a>.',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublishLayerVersionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20181031Layers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          CompatibleRuntime: Schema.optionalKey(
            Schema.Literals([
              'nodejs',
              'nodejs4.3',
              'nodejs6.10',
              'nodejs8.10',
              'nodejs10.x',
              'nodejs12.x',
              'nodejs14.x',
              'nodejs16.x',
              'java8',
              'java8.al2',
              'java11',
              'python2.7',
              'python3.6',
              'python3.7',
              'python3.8',
              'python3.9',
              'dotnetcore1.0',
              'dotnetcore2.0',
              'dotnetcore2.1',
              'dotnetcore3.1',
              'dotnet6',
              'nodejs4.3-edge',
              'go1.x',
              'ruby2.5',
              'ruby2.7',
              'provided',
              'provided.al2',
              'nodejs18.x',
              'python3.10',
              'java17',
              'ruby3.2',
              'python3.11',
            ]),
          ),
          Marker: Schema.optionalKey(Schema.String),
          MaxItems: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(50),
            ),
          ),
          CompatibleArchitecture: Schema.optionalKey(Schema.Literals(['x86_64', 'arm64'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListLayersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20181031LayersLayerNameVersionsVersionNumberPolicyStatementId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          LayerName: Schema.String.check(
            Schema.isPattern(
              /(arn:[a-zA-Z0-9-]+:lambda:[a-zA-Z0-9-]+:\d{12}:layer:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 140, {
              expected: 'a string of at most 140 characters',
            }),
          ),
          VersionNumber: Schema.Number.check(Schema.isInt()),
          StatementId: Schema.String.check(
            Schema.isPattern(/([a-zA-Z0-9-_]+)/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          RevisionId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
