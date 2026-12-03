import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  AdditionalAuthenticationProviderSchema,
  AssociateApiResponseSchema,
  AssociateMergedGraphqlApiResponseSchema,
  AssociateSourceGraphqlApiResponseSchema,
  AuthorizationConfigSchema,
  BooleanSchema,
  CachingKeysSchema,
  ConflictDetectionTypeSchema,
  ConflictHandlerTypeSchema,
  CreateApiCacheResponseSchema,
  CreateApiKeyResponseSchema,
  CreateDataSourceResponseSchema,
  CreateDomainNameResponseSchema,
  CreateFunctionResponseSchema,
  CreateGraphqlApiResponseSchema,
  CreateResolverResponseSchema,
  CreateTypeResponseSchema,
  DefaultActionSchema,
  DeleteApiCacheResponseSchema,
  DeleteApiKeyResponseSchema,
  DeleteDataSourceResponseSchema,
  DeleteDomainNameResponseSchema,
  DeleteFunctionResponseSchema,
  DeleteGraphqlApiResponseSchema,
  DeleteResolverResponseSchema,
  DeleteTypeResponseSchema,
  DeltaSyncConfigSchema,
  DisassociateApiResponseSchema,
  DisassociateMergedGraphqlApiResponseSchema,
  DisassociateSourceGraphqlApiResponseSchema,
  EvaluateCodeResponseSchema,
  EvaluateMappingTemplateResponseSchema,
  FieldLogLevelSchema,
  FlushApiCacheResponseSchema,
  FunctionsIdsSchema,
  GetApiAssociationResponseSchema,
  GetApiCacheResponseSchema,
  GetDataSourceResponseSchema,
  GetDomainNameResponseSchema,
  GetFunctionResponseSchema,
  GetGraphqlApiResponseSchema,
  GetIntrospectionSchemaResponseSchema,
  GetResolverResponseSchema,
  GetSchemaCreationStatusResponseSchema,
  GetSourceApiAssociationResponseSchema,
  GetTypeResponseSchema,
  LambdaConflictHandlerConfigSchema,
  ListApiKeysResponseSchema,
  ListDataSourcesResponseSchema,
  ListDomainNamesResponseSchema,
  ListFunctionsResponseSchema,
  ListGraphqlApisResponseSchema,
  ListResolversByFunctionResponseSchema,
  ListResolversResponseSchema,
  ListSourceApiAssociationsResponseSchema,
  ListTagsForResourceResponseSchema,
  ListTypesByAssociationResponseSchema,
  ListTypesResponseSchema,
  LongSchema,
  MergeTypeSchema,
  RdsHttpEndpointConfigSchema,
  RelationalDatabaseSourceTypeSchema,
  RuntimeNameSchema,
  StartSchemaCreationResponseSchema,
  StartSchemaMergeResponseSchema,
  StringSchema,
  TTLSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagValueSchema,
  UntagResourceResponseSchema,
  UpdateApiCacheResponseSchema,
  UpdateApiKeyResponseSchema,
  UpdateDataSourceResponseSchema,
  UpdateDomainNameResponseSchema,
  UpdateFunctionResponseSchema,
  UpdateGraphqlApiResponseSchema,
  UpdateResolverResponseSchema,
  UpdateSourceApiAssociationResponseSchema,
  UpdateTypeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1DomainnamesDomainNameApiassociation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domainName: Schema.String.check(
            Schema.isPattern(/^(\*[\w\d-]*\.)?([\w\d-]+\.)+[\w\d-]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 253, {
              expected: 'a string of at most 253 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetApiAssociationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DomainnamesDomainNameApiassociation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domainName: Schema.String.check(
            Schema.isPattern(/^(\*[\w\d-]*\.)?([\w\d-]+\.)+[\w\d-]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 253, {
              expected: 'a string of at most 253 characters',
            }),
          ),
          apiId: Schema.String.annotate({
            description: 'The API ID. Private APIs can not be associated with custom domains.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociateApiResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DomainnamesDomainNameApiassociation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domainName: Schema.String.check(
            Schema.isPattern(/^(\*[\w\d-]*\.)?([\w\d-]+\.)+[\w\d-]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 253, {
              expected: 'a string of at most 253 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DisassociateApiResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceApisSourceApiIdentifierMergedApiAssociations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sourceApiIdentifier: Schema.String,
          mergedApiIdentifier: Schema.String.annotate({
            description:
              'The identifier of the AppSync Merged API. This is generated by the AppSync service. In most cases, Merged APIs (especially in your account) only require the API ID value or ARN of the merged API. However, Merged APIs in other accounts (cross-account use cases) strictly require the full resource ARN of the merged API.',
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'The description field.' }),
          ),
          sourceApiAssociationConfig: Schema.optionalKey(
            Schema.Struct({
              mergeType: Schema.optionalKey(
                (() => {
                  const M0 = MergeTypeSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '<p>The property that indicates which merging option is enabled in the source API association.</p> <p>Valid merge types are <code>MANUAL_MERGE</code> (default) and <code>AUTO_MERGE</code>. Manual merges are the default behavior and require the user to trigger any changes from the source APIs to the merged API manually. Auto merges subscribe the merged API to the changes performed on the source APIs so that any change in the source APIs are also made to the merged API. Auto merges use <code>MergedApiExecutionRoleArn</code> to perform merge operations.</p>',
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
                'Describes properties used to specify configurations related to a source API.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociateMergedGraphqlApiResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MergedApisMergedApiIdentifierSourceApiAssociations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mergedApiIdentifier: Schema.String,
          sourceApiIdentifier: Schema.String.annotate({
            description:
              'The identifier of the AppSync Source API. This is generated by the AppSync service. In most cases, source APIs (especially in your account) only require the API ID value or ARN of the source API. However, source APIs from other accounts (cross-account use cases) strictly require the full resource ARN of the source API.',
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'The description field.' }),
          ),
          sourceApiAssociationConfig: Schema.optionalKey(
            Schema.Struct({
              mergeType: Schema.optionalKey(
                (() => {
                  const M0 = MergeTypeSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '<p>The property that indicates which merging option is enabled in the source API association.</p> <p>Valid merge types are <code>MANUAL_MERGE</code> (default) and <code>AUTO_MERGE</code>. Manual merges are the default behavior and require the user to trigger any changes from the source APIs to the merged API manually. Auto merges subscribe the merged API to the changes performed on the source APIs so that any change in the source APIs are also made to the merged API. Auto merges use <code>MergedApiExecutionRoleArn</code> to perform merge operations.</p>',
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
                'Describes properties used to specify configurations related to a source API.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssociateSourceGraphqlApiResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApisApiIdApiCaches: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ apiId: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetApiCacheResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApisApiIdApiCaches: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiId: Schema.String,
          ttl: Schema.Number.check(Schema.isInt()).annotate({
            description:
              '<p>TTL in seconds for cache entries.</p> <p>Valid values are 1–3,600 seconds.</p>',
          }),
          transitEncryptionEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Transit encryption flag when connecting to cache. You cannot update this setting after creation.',
            }),
          ),
          atRestEncryptionEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'At-rest encryption flag for cache. You cannot update this setting after creation.',
            }),
          ),
          apiCachingBehavior: Schema.Literals([
            'FULL_REQUEST_CACHING',
            'PER_RESOLVER_CACHING',
          ]).annotate({
            description:
              '<p>Caching behavior.</p> <ul> <li> <p> <b>FULL_REQUEST_CACHING</b>: All requests are fully cached.</p> </li> <li> <p> <b>PER_RESOLVER_CACHING</b>: Individual resolvers that you specify are cached.</p> </li> </ul>',
          }),
          type: Schema.Literals([
            'T2_SMALL',
            'T2_MEDIUM',
            'R4_LARGE',
            'R4_XLARGE',
            'R4_2XLARGE',
            'R4_4XLARGE',
            'R4_8XLARGE',
            'SMALL',
            'MEDIUM',
            'LARGE',
            'XLARGE',
            'LARGE_2X',
            'LARGE_4X',
            'LARGE_8X',
            'LARGE_12X',
          ]).annotate({
            description:
              '<p>The cache instance type. Valid values are </p> <ul> <li> <p> <code>SMALL</code> </p> </li> <li> <p> <code>MEDIUM</code> </p> </li> <li> <p> <code>LARGE</code> </p> </li> <li> <p> <code>XLARGE</code> </p> </li> <li> <p> <code>LARGE_2X</code> </p> </li> <li> <p> <code>LARGE_4X</code> </p> </li> <li> <p> <code>LARGE_8X</code> (not available in all regions)</p> </li> <li> <p> <code>LARGE_12X</code> </p> </li> </ul> <p>Historically, instance types were identified by an EC2-style value. As of July 2020, this is deprecated, and the generic identifiers above should be used.</p> <p>The following legacy instance types are available, but their use is discouraged:</p> <ul> <li> <p> <b>T2_SMALL</b>: A t2.small instance type.</p> </li> <li> <p> <b>T2_MEDIUM</b>: A t2.medium instance type.</p> </li> <li> <p> <b>R4_LARGE</b>: A r4.large instance type.</p> </li> <li> <p> <b>R4_XLARGE</b>: A r4.xlarge instance type.</p> </li> <li> <p> <b>R4_2XLARGE</b>: A r4.2xlarge instance type.</p> </li> <li> <p> <b>R4_4XLARGE</b>: A r4.4xlarge instance type.</p> </li> <li> <p> <b>R4_8XLARGE</b>: A r4.8xlarge instance type.</p> </li> </ul>',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateApiCacheResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ApisApiIdApiCaches: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ apiId: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeleteApiCacheResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApisApiIdApikeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiId: Schema.String,
          nextToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\\S]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 65536, {
                expected: 'a string of at most 65536 characters',
              }),
            ),
          ),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(25),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListApiKeysResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApisApiIdApikeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiId: Schema.String,
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'A description of the purpose of the API key.' }),
          ),
          expires: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'From the creation time, the time after which the API key expires. The date is represented as seconds since the epoch, rounded down to the nearest hour. The default value for this parameter is 7 days from creation time. For more information, see .',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateApiKeyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApisApiIdDatasources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiId: Schema.String,
          nextToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\\S]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 65536, {
                expected: 'a string of at most 65536 characters',
              }),
            ),
          ),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(25),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListDataSourcesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApisApiIdDatasources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiId: Schema.String,
          name: Schema.String.check(
            Schema.isPattern(/[_A-Za-z][_0-9A-Za-z]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 65536, {
              expected: 'a string of at most 65536 characters',
            }),
          ).annotate({ description: 'A user-supplied name for the <code>DataSource</code>.' }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A description of the <code>DataSource</code>.',
            }),
          ),
          type: Schema.Literals([
            'AWS_LAMBDA',
            'AMAZON_DYNAMODB',
            'AMAZON_ELASTICSEARCH',
            'NONE',
            'HTTP',
            'RELATIONAL_DATABASE',
            'AMAZON_OPENSEARCH_SERVICE',
            'AMAZON_EVENTBRIDGE',
          ]).annotate({ description: 'The type of the <code>DataSource</code>.' }),
          serviceRoleArn: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The Identity and Access Management (IAM) service role Amazon Resource Name (ARN) for the data source. The system assumes this role when accessing the data source.',
            }),
          ),
          dynamodbConfig: Schema.optionalKey(
            Schema.Struct({
              tableName: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({ description: 'The table name.' })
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
              awsRegion: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The Amazon Web Services Region.',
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
              useCallerCredentials: Schema.optionalKey(
                (() => {
                  const M0 = BooleanSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'Set to TRUE to use Amazon Cognito credentials with this data source.',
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
              deltaSyncConfig: Schema.optionalKey(
                (() => {
                  const M0 = DeltaSyncConfigSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The <code>DeltaSyncConfig</code> for a versioned data source.',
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
              versioned: Schema.optionalKey(
                (() => {
                  const M0 = BooleanSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'Set to TRUE to use Conflict Detection and Resolution with this data source.',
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
            }).annotate({ description: 'Describes an Amazon DynamoDB data source configuration.' }),
          ),
          lambdaConfig: Schema.optionalKey(
            Schema.Struct({
              lambdaFunctionArn: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The Amazon Resource Name (ARN) for the Lambda function.',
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
            }).annotate({ description: 'Describes an Lambda data source configuration.' }),
          ),
          elasticsearchConfig: Schema.optionalKey(
            Schema.Struct({
              endpoint: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({ description: 'The endpoint.' })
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
              awsRegion: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The Amazon Web Services Region.',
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
                '<p>Describes an OpenSearch data source configuration.</p> <p>As of September 2021, Amazon Elasticsearch service is Amazon OpenSearch Service. This configuration is deprecated. For new data sources, use <a>OpenSearchServiceDataSourceConfig</a> to specify an OpenSearch data source.</p>',
            }),
          ),
          openSearchServiceConfig: Schema.optionalKey(
            Schema.Struct({
              endpoint: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({ description: 'The endpoint.' })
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
              awsRegion: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The Amazon Web Services Region.',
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
            }).annotate({ description: 'Describes an OpenSearch data source configuration.' }),
          ),
          httpConfig: Schema.optionalKey(
            Schema.Struct({
              endpoint: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      "The HTTP URL endpoint. You can specify either the domain name or IP, and port combination, and the URL scheme must be HTTP or HTTPS. If you don't specify the port, AppSync uses the default port 80 for the HTTP endpoint and port 443 for HTTPS endpoints.",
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
              authorizationConfig: Schema.optionalKey(
                (() => {
                  const M0 = AuthorizationConfigSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The authorization configuration in case the HTTP endpoint requires authorization.',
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
            }).annotate({ description: 'Describes an HTTP data source configuration.' }),
          ),
          relationalDatabaseConfig: Schema.optionalKey(
            Schema.Struct({
              relationalDatabaseSourceType: Schema.optionalKey(
                (() => {
                  const M0 = RelationalDatabaseSourceTypeSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '<p>Source type for the relational database.</p> <ul> <li> <p> <b>RDS_HTTP_ENDPOINT</b>: The relational database source type is an Amazon Relational Database Service (Amazon RDS) HTTP endpoint.</p> </li> </ul>',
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
              rdsHttpEndpointConfig: Schema.optionalKey(
                (() => {
                  const M0 = RdsHttpEndpointConfigSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Amazon RDS HTTP endpoint settings.',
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
              description: 'Describes a relational database data source configuration.',
            }),
          ),
          eventBridgeConfig: Schema.optionalKey(
            Schema.Struct({
              eventBusArn: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The ARN of the event bus. For more information about event buses, see <a href="https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-event-bus.html">Amazon EventBridge event buses</a>.',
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
              description: 'Describes an Amazon EventBridge bus data source configuration.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateDataSourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Domainnames: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nextToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\\S]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 65536, {
                expected: 'a string of at most 65536 characters',
              }),
            ),
          ),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(25),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListDomainNamesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Domainnames: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domainName: Schema.String.check(
            Schema.isPattern(/^(\*[\w\d-]*\.)?([\w\d-]+\.)+[\w\d-]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 253, {
              expected: 'a string of at most 253 characters',
            }),
          ).annotate({ description: 'The domain name.' }),
          certificateArn: Schema.String.check(
            Schema.isPattern(
              /^arn:[a-z-]*:(acm|iam):[a-z0-9-]*:\d{12}:(certificate|server-certificate)\/[0-9A-Za-z_\/-]*$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 20, {
              expected: 'a string of at least 20 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ).annotate({
            description:
              'The Amazon Resource Name (ARN) of the certificate. This can be an Certificate Manager (ACM) certificate or an Identity and Access Management (IAM) server certificate.',
          }),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^.*$/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'A description of the <code>DomainName</code>.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateDomainNameResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApisApiIdFunctions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiId: Schema.String,
          nextToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\\S]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 65536, {
                expected: 'a string of at most 65536 characters',
              }),
            ),
          ),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(25),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListFunctionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApisApiIdFunctions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiId: Schema.String,
          name: Schema.String.check(
            Schema.isPattern(/[_A-Za-z][_0-9A-Za-z]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 65536, {
              expected: 'a string of at most 65536 characters',
            }),
          ).annotate({
            description:
              'The <code>Function</code> name. The function name does not have to be unique.',
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'The <code>Function</code> description.' }),
          ),
          dataSourceName: Schema.String.check(
            Schema.isPattern(/[_A-Za-z][_0-9A-Za-z]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 65536, {
              expected: 'a string of at most 65536 characters',
            }),
          ).annotate({ description: 'The <code>Function</code> <code>DataSource</code> name.' }),
          requestMappingTemplate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^.*$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 65536, {
                expected: 'a string of at most 65536 characters',
              }),
            ).annotate({
              description:
                'The <code>Function</code> request mapping template. Functions support only the 2018-05-29 version of the request mapping template.',
            }),
          ),
          responseMappingTemplate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^.*$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 65536, {
                expected: 'a string of at most 65536 characters',
              }),
            ).annotate({ description: 'The <code>Function</code> response mapping template.' }),
          ),
          functionVersion: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The <code>version</code> of the request mapping template. Currently, the supported value is 2018-05-29. Note that when using VTL and mapping templates, the <code>functionVersion</code> is required.',
            }),
          ),
          syncConfig: Schema.optionalKey(
            Schema.Struct({
              conflictHandler: Schema.optionalKey(
                (() => {
                  const M0 = ConflictHandlerTypeSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      "<p>The Conflict Resolution strategy to perform in the event of a conflict.</p> <ul> <li> <p> <b>OPTIMISTIC_CONCURRENCY</b>: Resolve conflicts by rejecting mutations when versions don't match the latest version at the server.</p> </li> <li> <p> <b>AUTOMERGE</b>: Resolve conflicts with the Automerge conflict resolution strategy.</p> </li> <li> <p> <b>LAMBDA</b>: Resolve conflicts with an Lambda function supplied in the <code>LambdaConflictHandlerConfig</code>.</p> </li> </ul>",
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
              conflictDetection: Schema.optionalKey(
                (() => {
                  const M0 = ConflictDetectionTypeSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '<p>The Conflict Detection strategy to use.</p> <ul> <li> <p> <b>VERSION</b>: Detect conflicts based on object versions for this resolver.</p> </li> <li> <p> <b>NONE</b>: Do not detect conflicts when invoking this resolver.</p> </li> </ul>',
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
              lambdaConflictHandlerConfig: Schema.optionalKey(
                (() => {
                  const M0 = LambdaConflictHandlerConfigSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The <code>LambdaConflictHandlerConfig</code> when configuring <code>LAMBDA</code> as the Conflict Handler.',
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
                '<p>Describes a Sync configuration for a resolver.</p> <p>Specifies which Conflict Detection strategy and Resolution strategy to use when the resolver is invoked.</p>',
            }),
          ),
          maxBatchSize: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2000),
            ).annotate({ description: 'The maximum batching size for a resolver.' }),
          ),
          runtime: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(
                (() => {
                  const M0 = RuntimeNameSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The <code>name</code> of the runtime to use. Currently, the only allowed value is <code>APPSYNC_JS</code>.',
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
              runtimeVersion: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The <code>version</code> of the runtime to use. Currently, the only allowed version is <code>1.0.0</code>.',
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
                'Describes a runtime used by an Amazon Web Services AppSync pipeline resolver or Amazon Web Services AppSync function. Specifies the name and version of the runtime to use. Note that if a runtime is specified, code must also be specified.',
            }),
          ),
          code: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 32768, {
                expected: 'a string of at most 32768 characters',
              }),
            ).annotate({
              description:
                'The <code>function</code> code that contains the request and response functions. When code is used, the <code>runtime</code> is required. The <code>runtime</code> value must be <code>APPSYNC_JS</code>.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateFunctionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Apis: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nextToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\\S]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 65536, {
                expected: 'a string of at most 65536 characters',
              }),
            ),
          ),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(25),
            ),
          ),
          apiType: Schema.optionalKey(Schema.Literals(['GRAPHQL', 'MERGED'])),
          owner: Schema.optionalKey(Schema.Literals(['CURRENT_ACCOUNT', 'OTHER_ACCOUNTS'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListGraphqlApisResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Apis: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description: 'A user-supplied name for the <code>GraphqlApi</code>.',
          }),
          logConfig: Schema.optionalKey(
            Schema.Struct({
              fieldLogLevel: Schema.optionalKey(
                (() => {
                  const M0 = FieldLogLevelSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '<p>The field logging level. Values can be NONE, ERROR, or ALL.</p> <ul> <li> <p> <b>NONE</b>: No field-level logs are captured.</p> </li> <li> <p> <b>ERROR</b>: Logs the following information only for the fields that are in error:</p> <ul> <li> <p>The error section in the server response.</p> </li> <li> <p>Field-level errors.</p> </li> <li> <p>The generated request/response functions that got resolved for error fields.</p> </li> </ul> </li> <li> <p> <b>ALL</b>: The following information is logged for all fields in the query:</p> <ul> <li> <p>Field-level tracing information.</p> </li> <li> <p>The generated request/response functions that got resolved for each field.</p> </li> </ul> </li> </ul>',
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
              cloudWatchLogsRoleArn: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The service role that AppSync assumes to publish to CloudWatch logs in your account.',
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
              excludeVerboseContent: Schema.optionalKey(
                (() => {
                  const M0 = BooleanSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'Set to TRUE to exclude sections that contain information such as headers, context, and evaluated mapping templates, regardless of logging level.',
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
            }).annotate({ description: 'The Amazon CloudWatch Logs configuration.' }),
          ),
          authenticationType: Schema.Literals([
            'API_KEY',
            'AWS_IAM',
            'AMAZON_COGNITO_USER_POOLS',
            'OPENID_CONNECT',
            'AWS_LAMBDA',
          ]).annotate({
            description:
              'The authentication type: API key, Identity and Access Management (IAM), OpenID Connect (OIDC), Amazon Cognito user pools, or Lambda.',
          }),
          userPoolConfig: Schema.optionalKey(
            Schema.Struct({
              userPoolId: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({ description: 'The user pool ID.' })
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
              awsRegion: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The Amazon Web Services Region in which the user pool was created.',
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
              defaultAction: Schema.optionalKey(
                (() => {
                  const M0 = DefaultActionSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      "The action that you want your GraphQL API to take when a request that uses Amazon Cognito user pool authentication doesn't match the Amazon Cognito user pool configuration.",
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
              appIdClientRegex: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      "A regular expression for validating the incoming Amazon Cognito user pool app client ID. If this value isn't set, no filtering is applied.",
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
            }).annotate({ description: 'Describes an Amazon Cognito user pool configuration.' }),
          ),
          openIDConnectConfig: Schema.optionalKey(
            Schema.Struct({
              issuer: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The issuer for the OIDC configuration. The issuer returned by discovery must exactly match the value of <code>iss</code> in the ID token.',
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
              clientId: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The client identifier of the relying party at the OpenID identity provider. This identifier is typically obtained when the relying party is registered with the OpenID identity provider. You can specify a regular expression so that AppSync can validate against multiple client identifiers at a time.',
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
              iatTTL: Schema.optionalKey(
                (() => {
                  const M0 = LongSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      "The number of milliseconds that a token is valid after it's issued to a user.",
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
              authTTL: Schema.optionalKey(
                (() => {
                  const M0 = LongSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The number of milliseconds that a token is valid after being authenticated.',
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
            }).annotate({ description: 'Describes an OpenID Connect (OIDC) configuration.' }),
          ),
          tags: Schema.optionalKey(
            Schema.Record(Schema.String, TagValueSchema).annotate({
              description:
                'A map with keys of <code>TagKey</code> objects and values of <code>TagValue</code> objects.',
            }),
          ),
          additionalAuthenticationProviders: Schema.optionalKey(
            Schema.Array(AdditionalAuthenticationProviderSchema).annotate({
              description:
                'A list of additional authentication providers for the <code>GraphqlApi</code> API.',
            }),
          ),
          xrayEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'A flag indicating whether to use X-Ray tracing for the <code>GraphqlApi</code>.',
            }),
          ),
          lambdaAuthorizerConfig: Schema.optionalKey(
            Schema.Struct({
              authorizerResultTtlInSeconds: Schema.optionalKey(
                (() => {
                  const M0 = TTLSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      "The number of seconds a response should be cached for. The default is 0 seconds, which disables caching. If you don't specify a value for <code>authorizerResultTtlInSeconds</code>, the default value is used. The maximum value is one hour (3600 seconds). The Lambda function can override this by returning a <code>ttlOverride</code> key in its response.",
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
              authorizerUri: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '<p>The Amazon Resource Name (ARN) of the Lambda function to be called for authorization. This can be a standard Lambda ARN, a version ARN (<code>.../v3</code>), or an alias ARN. </p> <p> <b>Note</b>: This Lambda function must have the following resource-based policy assigned to it. When configuring Lambda authorizers in the console, this is done for you. To use the Command Line Interface (CLI), run the following:</p> <p> <code>aws lambda add-permission --function-name "arn:aws:lambda:us-east-2:111122223333:function:my-function" --statement-id "appsync" --principal appsync.amazonaws.com --action lambda:InvokeFunction</code> </p>',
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
              identityValidationExpression: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'A regular expression for validation of tokens before the Lambda function is called.',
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
                'A <code>LambdaAuthorizerConfig</code> specifies how to authorize AppSync API access when using the <code>AWS_LAMBDA</code> authorizer mode. Be aware that an AppSync API can have only one Lambda authorizer configured at a time.',
            }),
          ),
          visibility: Schema.optionalKey(
            Schema.Literals(['GLOBAL', 'PRIVATE']).annotate({
              description:
                'Sets the value of the GraphQL API to public (<code>GLOBAL</code>) or private (<code>PRIVATE</code>). If no value is provided, the visibility will be set to <code>GLOBAL</code> by default. This value cannot be changed once the API has been created.',
            }),
          ),
          apiType: Schema.optionalKey(
            Schema.Literals(['GRAPHQL', 'MERGED']).annotate({
              description:
                'The value that indicates whether the GraphQL API is a standard API (<code>GRAPHQL</code>) or merged API (<code>MERGED</code>).',
            }),
          ),
          mergedApiExecutionRoleArn: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The Identity and Access Management service role ARN for a merged API. The AppSync service assumes this role on behalf of the Merged API to validate access to source APIs at runtime and to prompt the <code>AUTO_MERGE</code> to update the merged API endpoint with the source API changes automatically.',
            }),
          ),
          ownerContact: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '<p>The owner contact information for an API resource.</p> <p>This field accepts any string input with a length of 0 - 256 characters.</p>',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateGraphqlApiResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApisApiIdTypesTypeNameResolvers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiId: Schema.String,
          typeName: Schema.String,
          nextToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\\S]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 65536, {
                expected: 'a string of at most 65536 characters',
              }),
            ),
          ),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(25),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListResolversResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApisApiIdTypesTypeNameResolvers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiId: Schema.String,
          typeName: Schema.String.check(
            Schema.isPattern(/[_A-Za-z][_0-9A-Za-z]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 65536, {
              expected: 'a string of at most 65536 characters',
            }),
          ),
          fieldName: Schema.String.check(
            Schema.isPattern(/[_A-Za-z][_0-9A-Za-z]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 65536, {
              expected: 'a string of at most 65536 characters',
            }),
          ).annotate({ description: 'The name of the field to attach the resolver to.' }),
          dataSourceName: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[_A-Za-z][_0-9A-Za-z]*/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 65536, {
                expected: 'a string of at most 65536 characters',
              }),
            ).annotate({
              description: 'The name of the data source for which the resolver is being created.',
            }),
          ),
          requestMappingTemplate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^.*$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 65536, {
                expected: 'a string of at most 65536 characters',
              }),
            ).annotate({
              description:
                '<p>The mapping template to use for requests.</p> <p>A resolver uses a request mapping template to convert a GraphQL expression into a format that a data source can understand. Mapping templates are written in Apache Velocity Template Language (VTL).</p> <p>VTL request mapping templates are optional when using an Lambda data source. For all other data sources, VTL request and response mapping templates are required.</p>',
            }),
          ),
          responseMappingTemplate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^.*$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 65536, {
                expected: 'a string of at most 65536 characters',
              }),
            ).annotate({
              description: 'The mapping template to use for responses from the data source.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.Literals(['UNIT', 'PIPELINE']).annotate({
              description:
                '<p>The resolver type.</p> <ul> <li> <p> <b>UNIT</b>: A UNIT resolver type. A UNIT resolver is the default resolver type. You can use a UNIT resolver to run a GraphQL query against a single data source.</p> </li> <li> <p> <b>PIPELINE</b>: A PIPELINE resolver type. You can use a PIPELINE resolver to invoke a series of <code>Function</code> objects in a serial manner. You can use a pipeline resolver to run a GraphQL query against multiple data sources.</p> </li> </ul>',
            }),
          ),
          pipelineConfig: Schema.optionalKey(
            Schema.Struct({
              functions: Schema.optionalKey(
                (() => {
                  const M0 = FunctionsIdsSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'A list of <code>Function</code> objects.',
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
                'The pipeline configuration for a resolver of kind <code>PIPELINE</code>.',
            }),
          ),
          syncConfig: Schema.optionalKey(
            Schema.Struct({
              conflictHandler: Schema.optionalKey(
                (() => {
                  const M0 = ConflictHandlerTypeSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      "<p>The Conflict Resolution strategy to perform in the event of a conflict.</p> <ul> <li> <p> <b>OPTIMISTIC_CONCURRENCY</b>: Resolve conflicts by rejecting mutations when versions don't match the latest version at the server.</p> </li> <li> <p> <b>AUTOMERGE</b>: Resolve conflicts with the Automerge conflict resolution strategy.</p> </li> <li> <p> <b>LAMBDA</b>: Resolve conflicts with an Lambda function supplied in the <code>LambdaConflictHandlerConfig</code>.</p> </li> </ul>",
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
              conflictDetection: Schema.optionalKey(
                (() => {
                  const M0 = ConflictDetectionTypeSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '<p>The Conflict Detection strategy to use.</p> <ul> <li> <p> <b>VERSION</b>: Detect conflicts based on object versions for this resolver.</p> </li> <li> <p> <b>NONE</b>: Do not detect conflicts when invoking this resolver.</p> </li> </ul>',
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
              lambdaConflictHandlerConfig: Schema.optionalKey(
                (() => {
                  const M0 = LambdaConflictHandlerConfigSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The <code>LambdaConflictHandlerConfig</code> when configuring <code>LAMBDA</code> as the Conflict Handler.',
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
                '<p>Describes a Sync configuration for a resolver.</p> <p>Specifies which Conflict Detection strategy and Resolution strategy to use when the resolver is invoked.</p>',
            }),
          ),
          cachingConfig: Schema.optionalKey(
            Schema.Struct({
              ttl: Schema.optionalKey(
                (() => {
                  const M0 = LongSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '<p>The TTL in seconds for a resolver that has caching activated.</p> <p>Valid values are 1–3,600 seconds.</p>',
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
              cachingKeys: Schema.optionalKey(
                (() => {
                  const M0 = CachingKeysSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '<p>The caching keys for a resolver that has caching activated.</p> <p>Valid values are entries from the <code>$context.arguments</code>, <code>$context.source</code>, and <code>$context.identity</code> maps.</p>',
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
              description: 'The caching configuration for a resolver that has caching activated.',
            }),
          ),
          maxBatchSize: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2000),
            ).annotate({ description: 'The maximum batching size for a resolver.' }),
          ),
          runtime: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(
                (() => {
                  const M0 = RuntimeNameSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The <code>name</code> of the runtime to use. Currently, the only allowed value is <code>APPSYNC_JS</code>.',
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
              runtimeVersion: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The <code>version</code> of the runtime to use. Currently, the only allowed version is <code>1.0.0</code>.',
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
                'Describes a runtime used by an Amazon Web Services AppSync pipeline resolver or Amazon Web Services AppSync function. Specifies the name and version of the runtime to use. Note that if a runtime is specified, code must also be specified.',
            }),
          ),
          code: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 32768, {
                expected: 'a string of at most 32768 characters',
              }),
            ).annotate({
              description:
                'The <code>resolver</code> code that contains the request and response functions. When code is used, the <code>runtime</code> is required. The <code>runtime</code> value must be <code>APPSYNC_JS</code>.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateResolverResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApisApiIdTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiId: Schema.String,
          definition: Schema.String.annotate({
            description:
              '<p>The type definition, in GraphQL Schema Definition Language (SDL) format.</p> <p>For more information, see the <a href="http://graphql.org/learn/schema/">GraphQL SDL documentation</a>.</p>',
          }),
          format: Schema.Literals(['SDL', 'JSON']).annotate({
            description: 'The type format: SDL or JSON.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateTypeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApisApiIdApikeysId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiId: Schema.String,
          id: Schema.String,
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'A description of the purpose of the API key.' }),
          ),
          expires: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'From the update time, the time after which the API key expires. The date is represented as seconds since the epoch. For more information, see .',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateApiKeyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ApisApiIdApikeysId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ apiId: Schema.String, id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeleteApiKeyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApisApiIdDatasourcesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiId: Schema.String,
          name: Schema.String.check(
            Schema.isPattern(/[_A-Za-z][_0-9A-Za-z]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 65536, {
              expected: 'a string of at most 65536 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetDataSourceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApisApiIdDatasourcesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiId: Schema.String,
          name: Schema.String.check(
            Schema.isPattern(/[_A-Za-z][_0-9A-Za-z]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 65536, {
              expected: 'a string of at most 65536 characters',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'The new description for the data source.' }),
          ),
          type: Schema.Literals([
            'AWS_LAMBDA',
            'AMAZON_DYNAMODB',
            'AMAZON_ELASTICSEARCH',
            'NONE',
            'HTTP',
            'RELATIONAL_DATABASE',
            'AMAZON_OPENSEARCH_SERVICE',
            'AMAZON_EVENTBRIDGE',
          ]).annotate({ description: 'The new data source type.' }),
          serviceRoleArn: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The new service role Amazon Resource Name (ARN) for the data source.',
            }),
          ),
          dynamodbConfig: Schema.optionalKey(
            Schema.Struct({
              tableName: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({ description: 'The table name.' })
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
              awsRegion: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The Amazon Web Services Region.',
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
              useCallerCredentials: Schema.optionalKey(
                (() => {
                  const M0 = BooleanSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'Set to TRUE to use Amazon Cognito credentials with this data source.',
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
              deltaSyncConfig: Schema.optionalKey(
                (() => {
                  const M0 = DeltaSyncConfigSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The <code>DeltaSyncConfig</code> for a versioned data source.',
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
              versioned: Schema.optionalKey(
                (() => {
                  const M0 = BooleanSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'Set to TRUE to use Conflict Detection and Resolution with this data source.',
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
            }).annotate({ description: 'Describes an Amazon DynamoDB data source configuration.' }),
          ),
          lambdaConfig: Schema.optionalKey(
            Schema.Struct({
              lambdaFunctionArn: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The Amazon Resource Name (ARN) for the Lambda function.',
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
            }).annotate({ description: 'Describes an Lambda data source configuration.' }),
          ),
          elasticsearchConfig: Schema.optionalKey(
            Schema.Struct({
              endpoint: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({ description: 'The endpoint.' })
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
              awsRegion: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The Amazon Web Services Region.',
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
                '<p>Describes an OpenSearch data source configuration.</p> <p>As of September 2021, Amazon Elasticsearch service is Amazon OpenSearch Service. This configuration is deprecated. For new data sources, use <a>OpenSearchServiceDataSourceConfig</a> to specify an OpenSearch data source.</p>',
            }),
          ),
          openSearchServiceConfig: Schema.optionalKey(
            Schema.Struct({
              endpoint: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({ description: 'The endpoint.' })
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
              awsRegion: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The Amazon Web Services Region.',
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
            }).annotate({ description: 'Describes an OpenSearch data source configuration.' }),
          ),
          httpConfig: Schema.optionalKey(
            Schema.Struct({
              endpoint: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      "The HTTP URL endpoint. You can specify either the domain name or IP, and port combination, and the URL scheme must be HTTP or HTTPS. If you don't specify the port, AppSync uses the default port 80 for the HTTP endpoint and port 443 for HTTPS endpoints.",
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
              authorizationConfig: Schema.optionalKey(
                (() => {
                  const M0 = AuthorizationConfigSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The authorization configuration in case the HTTP endpoint requires authorization.',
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
            }).annotate({ description: 'Describes an HTTP data source configuration.' }),
          ),
          relationalDatabaseConfig: Schema.optionalKey(
            Schema.Struct({
              relationalDatabaseSourceType: Schema.optionalKey(
                (() => {
                  const M0 = RelationalDatabaseSourceTypeSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '<p>Source type for the relational database.</p> <ul> <li> <p> <b>RDS_HTTP_ENDPOINT</b>: The relational database source type is an Amazon Relational Database Service (Amazon RDS) HTTP endpoint.</p> </li> </ul>',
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
              rdsHttpEndpointConfig: Schema.optionalKey(
                (() => {
                  const M0 = RdsHttpEndpointConfigSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Amazon RDS HTTP endpoint settings.',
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
              description: 'Describes a relational database data source configuration.',
            }),
          ),
          eventBridgeConfig: Schema.optionalKey(
            Schema.Struct({
              eventBusArn: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The ARN of the event bus. For more information about event buses, see <a href="https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-event-bus.html">Amazon EventBridge event buses</a>.',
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
              description: 'Describes an Amazon EventBridge bus data source configuration.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateDataSourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ApisApiIdDatasourcesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiId: Schema.String,
          name: Schema.String.check(
            Schema.isPattern(/[_A-Za-z][_0-9A-Za-z]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 65536, {
              expected: 'a string of at most 65536 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteDataSourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DomainnamesDomainName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domainName: Schema.String.check(
            Schema.isPattern(/^(\*[\w\d-]*\.)?([\w\d-]+\.)+[\w\d-]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 253, {
              expected: 'a string of at most 253 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetDomainNameResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DomainnamesDomainName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domainName: Schema.String.check(
            Schema.isPattern(/^(\*[\w\d-]*\.)?([\w\d-]+\.)+[\w\d-]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 253, {
              expected: 'a string of at most 253 characters',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^.*$/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'A description of the <code>DomainName</code>.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateDomainNameResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DomainnamesDomainName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domainName: Schema.String.check(
            Schema.isPattern(/^(\*[\w\d-]*\.)?([\w\d-]+\.)+[\w\d-]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 253, {
              expected: 'a string of at most 253 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteDomainNameResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApisApiIdFunctionsFunctionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiId: Schema.String,
          functionId: Schema.String.check(
            Schema.isPattern(/[_A-Za-z][_0-9A-Za-z]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 65536, {
              expected: 'a string of at most 65536 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetFunctionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApisApiIdFunctionsFunctionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiId: Schema.String,
          functionId: Schema.String.check(
            Schema.isPattern(/[_A-Za-z][_0-9A-Za-z]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 65536, {
              expected: 'a string of at most 65536 characters',
            }),
          ),
          name: Schema.String.check(
            Schema.isPattern(/[_A-Za-z][_0-9A-Za-z]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 65536, {
              expected: 'a string of at most 65536 characters',
            }),
          ).annotate({ description: 'The <code>Function</code> name.' }),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'The <code>Function</code> description.' }),
          ),
          dataSourceName: Schema.String.check(
            Schema.isPattern(/[_A-Za-z][_0-9A-Za-z]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 65536, {
              expected: 'a string of at most 65536 characters',
            }),
          ).annotate({ description: 'The <code>Function</code> <code>DataSource</code> name.' }),
          requestMappingTemplate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^.*$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 65536, {
                expected: 'a string of at most 65536 characters',
              }),
            ).annotate({
              description:
                'The <code>Function</code> request mapping template. Functions support only the 2018-05-29 version of the request mapping template.',
            }),
          ),
          responseMappingTemplate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^.*$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 65536, {
                expected: 'a string of at most 65536 characters',
              }),
            ).annotate({ description: 'The <code>Function</code> request mapping template.' }),
          ),
          functionVersion: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The <code>version</code> of the request mapping template. Currently, the supported value is 2018-05-29. Note that when using VTL and mapping templates, the <code>functionVersion</code> is required.',
            }),
          ),
          syncConfig: Schema.optionalKey(
            Schema.Struct({
              conflictHandler: Schema.optionalKey(
                (() => {
                  const M0 = ConflictHandlerTypeSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      "<p>The Conflict Resolution strategy to perform in the event of a conflict.</p> <ul> <li> <p> <b>OPTIMISTIC_CONCURRENCY</b>: Resolve conflicts by rejecting mutations when versions don't match the latest version at the server.</p> </li> <li> <p> <b>AUTOMERGE</b>: Resolve conflicts with the Automerge conflict resolution strategy.</p> </li> <li> <p> <b>LAMBDA</b>: Resolve conflicts with an Lambda function supplied in the <code>LambdaConflictHandlerConfig</code>.</p> </li> </ul>",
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
              conflictDetection: Schema.optionalKey(
                (() => {
                  const M0 = ConflictDetectionTypeSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '<p>The Conflict Detection strategy to use.</p> <ul> <li> <p> <b>VERSION</b>: Detect conflicts based on object versions for this resolver.</p> </li> <li> <p> <b>NONE</b>: Do not detect conflicts when invoking this resolver.</p> </li> </ul>',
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
              lambdaConflictHandlerConfig: Schema.optionalKey(
                (() => {
                  const M0 = LambdaConflictHandlerConfigSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The <code>LambdaConflictHandlerConfig</code> when configuring <code>LAMBDA</code> as the Conflict Handler.',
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
                '<p>Describes a Sync configuration for a resolver.</p> <p>Specifies which Conflict Detection strategy and Resolution strategy to use when the resolver is invoked.</p>',
            }),
          ),
          maxBatchSize: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2000),
            ).annotate({ description: 'The maximum batching size for a resolver.' }),
          ),
          runtime: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(
                (() => {
                  const M0 = RuntimeNameSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The <code>name</code> of the runtime to use. Currently, the only allowed value is <code>APPSYNC_JS</code>.',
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
              runtimeVersion: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The <code>version</code> of the runtime to use. Currently, the only allowed version is <code>1.0.0</code>.',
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
                'Describes a runtime used by an Amazon Web Services AppSync pipeline resolver or Amazon Web Services AppSync function. Specifies the name and version of the runtime to use. Note that if a runtime is specified, code must also be specified.',
            }),
          ),
          code: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 32768, {
                expected: 'a string of at most 32768 characters',
              }),
            ).annotate({
              description:
                'The <code>function</code> code that contains the request and response functions. When code is used, the <code>runtime</code> is required. The <code>runtime</code> value must be <code>APPSYNC_JS</code>.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateFunctionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ApisApiIdFunctionsFunctionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiId: Schema.String,
          functionId: Schema.String.check(
            Schema.isPattern(/[_A-Za-z][_0-9A-Za-z]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 65536, {
              expected: 'a string of at most 65536 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteFunctionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApisApiId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ apiId: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetGraphqlApiResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApisApiId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiId: Schema.String,
          name: Schema.String.annotate({
            description: 'The new name for the <code>GraphqlApi</code> object.',
          }),
          logConfig: Schema.optionalKey(
            Schema.Struct({
              fieldLogLevel: Schema.optionalKey(
                (() => {
                  const M0 = FieldLogLevelSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '<p>The field logging level. Values can be NONE, ERROR, or ALL.</p> <ul> <li> <p> <b>NONE</b>: No field-level logs are captured.</p> </li> <li> <p> <b>ERROR</b>: Logs the following information only for the fields that are in error:</p> <ul> <li> <p>The error section in the server response.</p> </li> <li> <p>Field-level errors.</p> </li> <li> <p>The generated request/response functions that got resolved for error fields.</p> </li> </ul> </li> <li> <p> <b>ALL</b>: The following information is logged for all fields in the query:</p> <ul> <li> <p>Field-level tracing information.</p> </li> <li> <p>The generated request/response functions that got resolved for each field.</p> </li> </ul> </li> </ul>',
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
              cloudWatchLogsRoleArn: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The service role that AppSync assumes to publish to CloudWatch logs in your account.',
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
              excludeVerboseContent: Schema.optionalKey(
                (() => {
                  const M0 = BooleanSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'Set to TRUE to exclude sections that contain information such as headers, context, and evaluated mapping templates, regardless of logging level.',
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
            }).annotate({ description: 'The Amazon CloudWatch Logs configuration.' }),
          ),
          authenticationType: Schema.optionalKey(
            Schema.Literals([
              'API_KEY',
              'AWS_IAM',
              'AMAZON_COGNITO_USER_POOLS',
              'OPENID_CONNECT',
              'AWS_LAMBDA',
            ]).annotate({
              description: 'The new authentication type for the <code>GraphqlApi</code> object.',
            }),
          ),
          userPoolConfig: Schema.optionalKey(
            Schema.Struct({
              userPoolId: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({ description: 'The user pool ID.' })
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
              awsRegion: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The Amazon Web Services Region in which the user pool was created.',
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
              defaultAction: Schema.optionalKey(
                (() => {
                  const M0 = DefaultActionSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      "The action that you want your GraphQL API to take when a request that uses Amazon Cognito user pool authentication doesn't match the Amazon Cognito user pool configuration.",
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
              appIdClientRegex: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      "A regular expression for validating the incoming Amazon Cognito user pool app client ID. If this value isn't set, no filtering is applied.",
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
            }).annotate({ description: 'Describes an Amazon Cognito user pool configuration.' }),
          ),
          openIDConnectConfig: Schema.optionalKey(
            Schema.Struct({
              issuer: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The issuer for the OIDC configuration. The issuer returned by discovery must exactly match the value of <code>iss</code> in the ID token.',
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
              clientId: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The client identifier of the relying party at the OpenID identity provider. This identifier is typically obtained when the relying party is registered with the OpenID identity provider. You can specify a regular expression so that AppSync can validate against multiple client identifiers at a time.',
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
              iatTTL: Schema.optionalKey(
                (() => {
                  const M0 = LongSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      "The number of milliseconds that a token is valid after it's issued to a user.",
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
              authTTL: Schema.optionalKey(
                (() => {
                  const M0 = LongSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The number of milliseconds that a token is valid after being authenticated.',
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
            }).annotate({ description: 'Describes an OpenID Connect (OIDC) configuration.' }),
          ),
          additionalAuthenticationProviders: Schema.optionalKey(
            Schema.Array(AdditionalAuthenticationProviderSchema).annotate({
              description:
                'A list of additional authentication providers for the <code>GraphqlApi</code> API.',
            }),
          ),
          xrayEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'A flag indicating whether to use X-Ray tracing for the <code>GraphqlApi</code>.',
            }),
          ),
          lambdaAuthorizerConfig: Schema.optionalKey(
            Schema.Struct({
              authorizerResultTtlInSeconds: Schema.optionalKey(
                (() => {
                  const M0 = TTLSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      "The number of seconds a response should be cached for. The default is 0 seconds, which disables caching. If you don't specify a value for <code>authorizerResultTtlInSeconds</code>, the default value is used. The maximum value is one hour (3600 seconds). The Lambda function can override this by returning a <code>ttlOverride</code> key in its response.",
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
              authorizerUri: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '<p>The Amazon Resource Name (ARN) of the Lambda function to be called for authorization. This can be a standard Lambda ARN, a version ARN (<code>.../v3</code>), or an alias ARN. </p> <p> <b>Note</b>: This Lambda function must have the following resource-based policy assigned to it. When configuring Lambda authorizers in the console, this is done for you. To use the Command Line Interface (CLI), run the following:</p> <p> <code>aws lambda add-permission --function-name "arn:aws:lambda:us-east-2:111122223333:function:my-function" --statement-id "appsync" --principal appsync.amazonaws.com --action lambda:InvokeFunction</code> </p>',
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
              identityValidationExpression: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'A regular expression for validation of tokens before the Lambda function is called.',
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
                'A <code>LambdaAuthorizerConfig</code> specifies how to authorize AppSync API access when using the <code>AWS_LAMBDA</code> authorizer mode. Be aware that an AppSync API can have only one Lambda authorizer configured at a time.',
            }),
          ),
          mergedApiExecutionRoleArn: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The Identity and Access Management service role ARN for a merged API. The AppSync service assumes this role on behalf of the Merged API to validate access to source APIs at runtime and to prompt the <code>AUTO_MERGE</code> to update the merged API endpoint with the source API changes automatically.',
            }),
          ),
          ownerContact: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '<p>The owner contact information for an API resource.</p> <p>This field accepts any string input with a length of 0 - 256 characters.</p>',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateGraphqlApiResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ApisApiId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ apiId: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeleteGraphqlApiResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApisApiIdTypesTypeNameResolversFieldName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiId: Schema.String,
          typeName: Schema.String.check(
            Schema.isPattern(/[_A-Za-z][_0-9A-Za-z]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 65536, {
              expected: 'a string of at most 65536 characters',
            }),
          ),
          fieldName: Schema.String.check(
            Schema.isPattern(/[_A-Za-z][_0-9A-Za-z]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 65536, {
              expected: 'a string of at most 65536 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetResolverResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApisApiIdTypesTypeNameResolversFieldName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiId: Schema.String,
          typeName: Schema.String.check(
            Schema.isPattern(/[_A-Za-z][_0-9A-Za-z]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 65536, {
              expected: 'a string of at most 65536 characters',
            }),
          ),
          fieldName: Schema.String.check(
            Schema.isPattern(/[_A-Za-z][_0-9A-Za-z]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 65536, {
              expected: 'a string of at most 65536 characters',
            }),
          ),
          dataSourceName: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[_A-Za-z][_0-9A-Za-z]*/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 65536, {
                expected: 'a string of at most 65536 characters',
              }),
            ).annotate({ description: 'The new data source name.' }),
          ),
          requestMappingTemplate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^.*$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 65536, {
                expected: 'a string of at most 65536 characters',
              }),
            ).annotate({
              description:
                '<p>The new request mapping template.</p> <p>A resolver uses a request mapping template to convert a GraphQL expression into a format that a data source can understand. Mapping templates are written in Apache Velocity Template Language (VTL).</p> <p>VTL request mapping templates are optional when using an Lambda data source. For all other data sources, VTL request and response mapping templates are required.</p>',
            }),
          ),
          responseMappingTemplate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^.*$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 65536, {
                expected: 'a string of at most 65536 characters',
              }),
            ).annotate({ description: 'The new response mapping template.' }),
          ),
          kind: Schema.optionalKey(
            Schema.Literals(['UNIT', 'PIPELINE']).annotate({
              description:
                '<p>The resolver type.</p> <ul> <li> <p> <b>UNIT</b>: A UNIT resolver type. A UNIT resolver is the default resolver type. You can use a UNIT resolver to run a GraphQL query against a single data source.</p> </li> <li> <p> <b>PIPELINE</b>: A PIPELINE resolver type. You can use a PIPELINE resolver to invoke a series of <code>Function</code> objects in a serial manner. You can use a pipeline resolver to run a GraphQL query against multiple data sources.</p> </li> </ul>',
            }),
          ),
          pipelineConfig: Schema.optionalKey(
            Schema.Struct({
              functions: Schema.optionalKey(
                (() => {
                  const M0 = FunctionsIdsSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'A list of <code>Function</code> objects.',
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
                'The pipeline configuration for a resolver of kind <code>PIPELINE</code>.',
            }),
          ),
          syncConfig: Schema.optionalKey(
            Schema.Struct({
              conflictHandler: Schema.optionalKey(
                (() => {
                  const M0 = ConflictHandlerTypeSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      "<p>The Conflict Resolution strategy to perform in the event of a conflict.</p> <ul> <li> <p> <b>OPTIMISTIC_CONCURRENCY</b>: Resolve conflicts by rejecting mutations when versions don't match the latest version at the server.</p> </li> <li> <p> <b>AUTOMERGE</b>: Resolve conflicts with the Automerge conflict resolution strategy.</p> </li> <li> <p> <b>LAMBDA</b>: Resolve conflicts with an Lambda function supplied in the <code>LambdaConflictHandlerConfig</code>.</p> </li> </ul>",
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
              conflictDetection: Schema.optionalKey(
                (() => {
                  const M0 = ConflictDetectionTypeSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '<p>The Conflict Detection strategy to use.</p> <ul> <li> <p> <b>VERSION</b>: Detect conflicts based on object versions for this resolver.</p> </li> <li> <p> <b>NONE</b>: Do not detect conflicts when invoking this resolver.</p> </li> </ul>',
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
              lambdaConflictHandlerConfig: Schema.optionalKey(
                (() => {
                  const M0 = LambdaConflictHandlerConfigSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The <code>LambdaConflictHandlerConfig</code> when configuring <code>LAMBDA</code> as the Conflict Handler.',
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
                '<p>Describes a Sync configuration for a resolver.</p> <p>Specifies which Conflict Detection strategy and Resolution strategy to use when the resolver is invoked.</p>',
            }),
          ),
          cachingConfig: Schema.optionalKey(
            Schema.Struct({
              ttl: Schema.optionalKey(
                (() => {
                  const M0 = LongSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '<p>The TTL in seconds for a resolver that has caching activated.</p> <p>Valid values are 1–3,600 seconds.</p>',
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
              cachingKeys: Schema.optionalKey(
                (() => {
                  const M0 = CachingKeysSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '<p>The caching keys for a resolver that has caching activated.</p> <p>Valid values are entries from the <code>$context.arguments</code>, <code>$context.source</code>, and <code>$context.identity</code> maps.</p>',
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
              description: 'The caching configuration for a resolver that has caching activated.',
            }),
          ),
          maxBatchSize: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(2000),
            ).annotate({ description: 'The maximum batching size for a resolver.' }),
          ),
          runtime: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(
                (() => {
                  const M0 = RuntimeNameSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The <code>name</code> of the runtime to use. Currently, the only allowed value is <code>APPSYNC_JS</code>.',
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
              runtimeVersion: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The <code>version</code> of the runtime to use. Currently, the only allowed version is <code>1.0.0</code>.',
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
                'Describes a runtime used by an Amazon Web Services AppSync pipeline resolver or Amazon Web Services AppSync function. Specifies the name and version of the runtime to use. Note that if a runtime is specified, code must also be specified.',
            }),
          ),
          code: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 32768, {
                expected: 'a string of at most 32768 characters',
              }),
            ).annotate({
              description:
                'The <code>resolver</code> code that contains the request and response functions. When code is used, the <code>runtime</code> is required. The <code>runtime</code> value must be <code>APPSYNC_JS</code>.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateResolverResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ApisApiIdTypesTypeNameResolversFieldName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiId: Schema.String,
          typeName: Schema.String.check(
            Schema.isPattern(/[_A-Za-z][_0-9A-Za-z]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 65536, {
              expected: 'a string of at most 65536 characters',
            }),
          ),
          fieldName: Schema.String.check(
            Schema.isPattern(/[_A-Za-z][_0-9A-Za-z]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 65536, {
              expected: 'a string of at most 65536 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteResolverResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApisApiIdTypesTypeName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiId: Schema.String,
          typeName: Schema.String.check(
            Schema.isPattern(/[_A-Za-z][_0-9A-Za-z]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 65536, {
              expected: 'a string of at most 65536 characters',
            }),
          ),
          definition: Schema.optionalKey(
            Schema.String.annotate({ description: 'The new definition.' }),
          ),
          format: Schema.Literals(['SDL', 'JSON']).annotate({
            description: 'The new type format: SDL or JSON.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateTypeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ApisApiIdTypesTypeName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiId: Schema.String,
          typeName: Schema.String.check(
            Schema.isPattern(/[_A-Za-z][_0-9A-Za-z]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 65536, {
              expected: 'a string of at most 65536 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteTypeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SourceApisSourceApiIdentifierMergedApiAssociationsAssociationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sourceApiIdentifier: Schema.String, associationId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DisassociateMergedGraphqlApiResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ mergedApiIdentifier: Schema.String, associationId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetSourceApiAssociationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          associationId: Schema.String,
          mergedApiIdentifier: Schema.String,
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'The description field.' }),
          ),
          sourceApiAssociationConfig: Schema.optionalKey(
            Schema.Struct({
              mergeType: Schema.optionalKey(
                (() => {
                  const M0 = MergeTypeSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '<p>The property that indicates which merging option is enabled in the source API association.</p> <p>Valid merge types are <code>MANUAL_MERGE</code> (default) and <code>AUTO_MERGE</code>. Manual merges are the default behavior and require the user to trigger any changes from the source APIs to the merged API manually. Auto merges subscribe the merged API to the changes performed on the source APIs so that any change in the source APIs are also made to the merged API. Auto merges use <code>MergedApiExecutionRoleArn</code> to perform merge operations.</p>',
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
                'Describes properties used to specify configurations related to a source API.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateSourceApiAssociationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ mergedApiIdentifier: Schema.String, associationId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DisassociateSourceGraphqlApiResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DataplaneEvaluatecode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          runtime: Schema.Struct({
            name: Schema.optionalKey(
              (() => {
                const M0 = RuntimeNameSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    'The <code>name</code> of the runtime to use. Currently, the only allowed value is <code>APPSYNC_JS</code>.',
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
            runtimeVersion: Schema.optionalKey(
              (() => {
                const M0 = StringSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    'The <code>version</code> of the runtime to use. Currently, the only allowed version is <code>1.0.0</code>.',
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
              'Describes a runtime used by an Amazon Web Services AppSync pipeline resolver or Amazon Web Services AppSync function. Specifies the name and version of the runtime to use. Note that if a runtime is specified, code must also be specified.',
          }),
          code: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 32768, {
              expected: 'a string of at most 32768 characters',
            }),
          ).annotate({
            description:
              'The code definition to be evaluated. Note that <code>code</code> and <code>runtime</code> are both required for this action. The <code>runtime</code> value must be <code>APPSYNC_JS</code>.',
          }),
          context: Schema.String.check(
            Schema.isPattern(/^[\s\S]*$/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 28000, {
              expected: 'a string of at most 28000 characters',
            }),
          ).annotate({
            description:
              'The map that holds all of the contextual information for your resolver invocation. A <code>context</code> is required for this action.',
          }),
          function: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The function within the code to be evaluated. If provided, the valid values are <code>request</code> and <code>response</code>.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EvaluateCodeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DataplaneEvaluatetemplate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          template: Schema.String.check(
            Schema.isPattern(/^[\s\S]*$/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 65536, {
              expected: 'a string of at most 65536 characters',
            }),
          ).annotate({
            description:
              'The mapping template; this can be a request or response template. A <code>template</code> is required for this action.',
          }),
          context: Schema.String.check(
            Schema.isPattern(/^[\s\S]*$/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 28000, {
              expected: 'a string of at most 28000 characters',
            }),
          ).annotate({
            description:
              'The map that holds all of the contextual information for your resolver invocation. A <code>context</code> is required for this action.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EvaluateMappingTemplateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ApisApiIdFlushCache: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ apiId: Schema.String })))
    .output(Schema.toStandardSchemaV1(FlushApiCacheResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApisApiIdSchemaFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiId: Schema.String,
          format: Schema.Literals(['SDL', 'JSON']),
          includeDirectives: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetIntrospectionSchemaResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApisApiIdSchemacreation: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ apiId: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetSchemaCreationStatusResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApisApiIdSchemacreation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiId: Schema.String,
          definition: Schema.String.annotate({
            description: 'The schema definition, in GraphQL schema language format.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StartSchemaCreationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApisApiIdTypesTypeNameFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiId: Schema.String,
          typeName: Schema.String.check(
            Schema.isPattern(/[_A-Za-z][_0-9A-Za-z]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 65536, {
              expected: 'a string of at most 65536 characters',
            }),
          ),
          format: Schema.Literals(['SDL', 'JSON']),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetTypeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApisApiIdFunctionsFunctionIdResolvers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiId: Schema.String,
          functionId: Schema.String,
          nextToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\\S]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 65536, {
                expected: 'a string of at most 65536 characters',
              }),
            ),
          ),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(25),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListResolversByFunctionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApisApiIdSourceApiAssociations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiId: Schema.String,
          nextToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\\S]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 65536, {
                expected: 'a string of at most 65536 characters',
              }),
            ),
          ),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(25),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListSourceApiAssociationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TagsResourceArn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resourceArn: Schema.String.check(
            Schema.isPattern(
              /^arn:aws:appsync:[A-Za-z0-9_\/.-]{0,63}:\d{12}:apis\/[0-9A-Za-z_-]{26}$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 70, {
              expected: 'a string of at least 70 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 75, {
              expected: 'a string of at most 75 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListTagsForResourceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TagsResourceArn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resourceArn: Schema.String.check(
            Schema.isPattern(
              /^arn:aws:appsync:[A-Za-z0-9_\/.-]{0,63}:\d{12}:apis\/[0-9A-Za-z_-]{26}$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 70, {
              expected: 'a string of at least 70 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 75, {
              expected: 'a string of at most 75 characters',
            }),
          ),
          tags: Schema.Record(Schema.String, TagValueSchema).annotate({
            description:
              'A map with keys of <code>TagKey</code> objects and values of <code>TagValue</code> objects.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagResourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApisApiIdTypesFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiId: Schema.String,
          format: Schema.Literals(['SDL', 'JSON']),
          nextToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\\S]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 65536, {
                expected: 'a string of at most 65536 characters',
              }),
            ),
          ),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(25),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListTypesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdTypesFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mergedApiIdentifier: Schema.String,
          associationId: Schema.String,
          format: Schema.Literals(['SDL', 'JSON']),
          nextToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\\S]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 65536, {
                expected: 'a string of at most 65536 characters',
              }),
            ),
          ),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(25),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListTypesByAssociationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MergedApisMergedApiIdentifierSourceApiAssociationsAssociationIdMerge: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ associationId: Schema.String, mergedApiIdentifier: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StartSchemaMergeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TagsResourceArnTagKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resourceArn: Schema.String.check(
            Schema.isPattern(
              /^arn:aws:appsync:[A-Za-z0-9_\/.-]{0,63}:\d{12}:apis\/[0-9A-Za-z_-]{26}$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 70, {
              expected: 'a string of at least 70 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 75, {
              expected: 'a string of at most 75 characters',
            }),
          ),
          tagKeys: Schema.Array(TagKeySchema).check(Schema.isMinLength(1), Schema.isMaxLength(50)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UntagResourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApisApiIdApiCachesUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiId: Schema.String,
          ttl: Schema.Number.check(Schema.isInt()).annotate({
            description:
              '<p>TTL in seconds for cache entries.</p> <p>Valid values are 1–3,600 seconds.</p>',
          }),
          apiCachingBehavior: Schema.Literals([
            'FULL_REQUEST_CACHING',
            'PER_RESOLVER_CACHING',
          ]).annotate({
            description:
              '<p>Caching behavior.</p> <ul> <li> <p> <b>FULL_REQUEST_CACHING</b>: All requests are fully cached.</p> </li> <li> <p> <b>PER_RESOLVER_CACHING</b>: Individual resolvers that you specify are cached.</p> </li> </ul>',
          }),
          type: Schema.Literals([
            'T2_SMALL',
            'T2_MEDIUM',
            'R4_LARGE',
            'R4_XLARGE',
            'R4_2XLARGE',
            'R4_4XLARGE',
            'R4_8XLARGE',
            'SMALL',
            'MEDIUM',
            'LARGE',
            'XLARGE',
            'LARGE_2X',
            'LARGE_4X',
            'LARGE_8X',
            'LARGE_12X',
          ]).annotate({
            description:
              '<p>The cache instance type. Valid values are </p> <ul> <li> <p> <code>SMALL</code> </p> </li> <li> <p> <code>MEDIUM</code> </p> </li> <li> <p> <code>LARGE</code> </p> </li> <li> <p> <code>XLARGE</code> </p> </li> <li> <p> <code>LARGE_2X</code> </p> </li> <li> <p> <code>LARGE_4X</code> </p> </li> <li> <p> <code>LARGE_8X</code> (not available in all regions)</p> </li> <li> <p> <code>LARGE_12X</code> </p> </li> </ul> <p>Historically, instance types were identified by an EC2-style value. As of July 2020, this is deprecated, and the generic identifiers above should be used.</p> <p>The following legacy instance types are available, but their use is discouraged:</p> <ul> <li> <p> <b>T2_SMALL</b>: A t2.small instance type.</p> </li> <li> <p> <b>T2_MEDIUM</b>: A t2.medium instance type.</p> </li> <li> <p> <b>R4_LARGE</b>: A r4.large instance type.</p> </li> <li> <p> <b>R4_XLARGE</b>: A r4.xlarge instance type.</p> </li> <li> <p> <b>R4_2XLARGE</b>: A r4.2xlarge instance type.</p> </li> <li> <p> <b>R4_4XLARGE</b>: A r4.4xlarge instance type.</p> </li> <li> <p> <b>R4_8XLARGE</b>: A r4.8xlarge instance type.</p> </li> </ul>',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateApiCacheResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
