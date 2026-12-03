import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  ApplicationArnListSchema,
  AssumeRoleArnSchema,
  BulkPublishResponseSchema,
  DeleteDatasetResponseSchema,
  DescribeDatasetResponseSchema,
  DescribeIdentityPoolUsageResponseSchema,
  DescribeIdentityUsageResponseSchema,
  GetBulkPublishDetailsResponseSchema,
  GetCognitoEventsResponseSchema,
  GetIdentityPoolConfigurationResponseSchema,
  LambdaFunctionArnSchema,
  ListDatasetsResponseSchema,
  ListIdentityPoolUsageResponseSchema,
  ListRecordsResponseSchema,
  RecordPatchSchema,
  RegisterDeviceResponseSchema,
  SetIdentityPoolConfigurationResponseSchema,
  StreamNameSchema,
  StreamingStatusSchema,
  SubscribeToDatasetResponseSchema,
  UnsubscribeFromDatasetResponseSchema,
  UpdateRecordsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const identitypoolsRouter = t.router({
  postIdentitypoolsIdentityPoolIdBulkpublish: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          IdentityPoolId: Schema.String.check(
            Schema.isPattern(/[\w-]+:[0-9a-f-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 55, {
              expected: 'a string of at most 55 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BulkPublishResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          IdentityPoolId: Schema.String.check(
            Schema.isPattern(/[\w-]+:[0-9a-f-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 55, {
              expected: 'a string of at most 55 characters',
            }),
          ),
          IdentityId: Schema.String.check(
            Schema.isPattern(/[\w-]+:[0-9a-f-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 55, {
              expected: 'a string of at most 55 characters',
            }),
          ),
          DatasetName: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9_.:-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeDatasetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          IdentityPoolId: Schema.String.check(
            Schema.isPattern(/[\w-]+:[0-9a-f-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 55, {
              expected: 'a string of at most 55 characters',
            }),
          ),
          IdentityId: Schema.String.check(
            Schema.isPattern(/[\w-]+:[0-9a-f-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 55, {
              expected: 'a string of at most 55 characters',
            }),
          ),
          DatasetName: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9_.:-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          DeviceId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'The unique ID generated for this device by Cognito.' }),
          ),
          RecordPatches: Schema.optionalKey(
            Schema.Array(RecordPatchSchema).annotate({
              description: 'A list of patch operations.',
            }),
          ),
          SyncSessionToken: Schema.String.annotate({
            description:
              'The SyncSessionToken returned by a previous call to ListRecords for this dataset and identity.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateRecordsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          IdentityPoolId: Schema.String.check(
            Schema.isPattern(/[\w-]+:[0-9a-f-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 55, {
              expected: 'a string of at most 55 characters',
            }),
          ),
          IdentityId: Schema.String.check(
            Schema.isPattern(/[\w-]+:[0-9a-f-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 55, {
              expected: 'a string of at most 55 characters',
            }),
          ),
          DatasetName: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9_.:-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteDatasetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentitypoolsIdentityPoolId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          IdentityPoolId: Schema.String.check(
            Schema.isPattern(/[\w-]+:[0-9a-f-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 55, {
              expected: 'a string of at most 55 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeIdentityPoolUsageResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentitypoolsIdentityPoolIdIdentitiesIdentityId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          IdentityPoolId: Schema.String.check(
            Schema.isPattern(/[\w-]+:[0-9a-f-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 55, {
              expected: 'a string of at most 55 characters',
            }),
          ),
          IdentityId: Schema.String.check(
            Schema.isPattern(/[\w-]+:[0-9a-f-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 55, {
              expected: 'a string of at most 55 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeIdentityUsageResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentitypoolsIdentityPoolIdGetBulkPublishDetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          IdentityPoolId: Schema.String.check(
            Schema.isPattern(/[\w-]+:[0-9a-f-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 55, {
              expected: 'a string of at most 55 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetBulkPublishDetailsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentitypoolsIdentityPoolIdEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          IdentityPoolId: Schema.String.check(
            Schema.isPattern(/[\w-]+:[0-9a-f-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 55, {
              expected: 'a string of at most 55 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetCognitoEventsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentitypoolsIdentityPoolIdEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          IdentityPoolId: Schema.String.check(
            Schema.isPattern(/[\w-]+:[0-9a-f-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 55, {
              expected: 'a string of at most 55 characters',
            }),
          ),
          Events: Schema.Record(Schema.String, LambdaFunctionArnSchema).annotate({
            description: 'The events to configure',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentitypoolsIdentityPoolIdConfiguration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          IdentityPoolId: Schema.String.check(
            Schema.isPattern(/[\w-]+:[0-9a-f-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 55, {
              expected: 'a string of at most 55 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetIdentityPoolConfigurationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentitypoolsIdentityPoolIdConfiguration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          IdentityPoolId: Schema.String.check(
            Schema.isPattern(/[\w-]+:[0-9a-f-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 55, {
              expected: 'a string of at most 55 characters',
            }),
          ),
          PushSync: Schema.optionalKey(
            Schema.Struct({
              ApplicationArns: Schema.optionalKey(
                (() => {
                  const M0 = ApplicationArnListSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'List of SNS platform application ARNs that could be used by clients.',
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
              RoleArn: Schema.optionalKey(
                (() => {
                  const M0 = AssumeRoleArnSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'A role configured to allow Cognito to call SNS on behalf of the developer.',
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
              description: 'Configuration options to be applied to the identity pool.',
            }),
          ),
          CognitoStreams: Schema.optionalKey(
            Schema.Struct({
              StreamName: Schema.optionalKey(
                (() => {
                  const M0 = StreamNameSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The name of the Cognito stream to receive updates. This stream must be in the developers account and in the same region as the identity pool.',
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
              RoleArn: Schema.optionalKey(
                (() => {
                  const M0 = AssumeRoleArnSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The ARN of the role Amazon Cognito can assume in order to publish to the stream. This role must grant access to Amazon Cognito (cognito-sync) to invoke PutRecord on your Cognito stream.',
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
              StreamingStatus: Schema.optionalKey(
                (() => {
                  const M0 = StreamingStatusSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'Status of the Cognito streams. Valid values are: <p>ENABLED - Streaming of updates to identity pool is enabled.</p> <p>DISABLED - Streaming of updates to identity pool is disabled. Bulk publish will also fail if StreamingStatus is DISABLED.</p>',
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
            }).annotate({ description: 'Configuration options for configure Cognito streams.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SetIdentityPoolConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          IdentityPoolId: Schema.String.check(
            Schema.isPattern(/[\w-]+:[0-9a-f-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 55, {
              expected: 'a string of at most 55 characters',
            }),
          ),
          IdentityId: Schema.String.check(
            Schema.isPattern(/[\w-]+:[0-9a-f-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 55, {
              expected: 'a string of at most 55 characters',
            }),
          ),
          nextToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListDatasetsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentitypools: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nextToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListIdentityPoolUsageResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameRecords: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          IdentityPoolId: Schema.String.check(
            Schema.isPattern(/[\w-]+:[0-9a-f-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 55, {
              expected: 'a string of at most 55 characters',
            }),
          ),
          IdentityId: Schema.String.check(
            Schema.isPattern(/[\w-]+:[0-9a-f-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 55, {
              expected: 'a string of at most 55 characters',
            }),
          ),
          DatasetName: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9_.:-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          lastSyncCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          nextToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          syncSessionToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListRecordsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentitypoolsIdentityPoolIdIdentityIdentityIdDevice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          IdentityPoolId: Schema.String.check(
            Schema.isPattern(/[\w-]+:[0-9a-f-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 55, {
              expected: 'a string of at most 55 characters',
            }),
          ),
          IdentityId: Schema.String.check(
            Schema.isPattern(/[\w-]+:[0-9a-f-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 55, {
              expected: 'a string of at most 55 characters',
            }),
          ),
          Platform: Schema.Literals(['APNS', 'APNS_SANDBOX', 'GCM', 'ADM']).annotate({
            description: 'The SNS platform type (e.g. GCM, SDM, APNS, APNS_SANDBOX).',
          }),
          Token: Schema.String.annotate({ description: 'The push token.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RegisterDeviceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameSubscriptionsDeviceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            IdentityPoolId: Schema.String.check(
              Schema.isPattern(/[\w-]+:[0-9a-f-]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 55, {
                expected: 'a string of at most 55 characters',
              }),
            ),
            IdentityId: Schema.String.check(
              Schema.isPattern(/[\w-]+:[0-9a-f-]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 55, {
                expected: 'a string of at most 55 characters',
              }),
            ),
            DatasetName: Schema.String.check(
              Schema.isPattern(/[a-zA-Z0-9_.:-]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
            DeviceId: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(SubscribeToDatasetResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentitypoolsIdentityPoolIdIdentitiesIdentityIdDatasetsDatasetNameSubscriptionsDeviceId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            IdentityPoolId: Schema.String.check(
              Schema.isPattern(/[\w-]+:[0-9a-f-]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 55, {
                expected: 'a string of at most 55 characters',
              }),
            ),
            IdentityId: Schema.String.check(
              Schema.isPattern(/[\w-]+:[0-9a-f-]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 55, {
                expected: 'a string of at most 55 characters',
              }),
            ),
            DatasetName: Schema.String.check(
              Schema.isPattern(/[a-zA-Z0-9_.:-]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
            DeviceId: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(UnsubscribeFromDatasetResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
