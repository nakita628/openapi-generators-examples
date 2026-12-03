import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  ConfigureLogsResponseSchema,
  CreateChannelResponseSchema,
  DeleteChannelResponseSchema,
  DescribeChannelResponseSchema,
  ListChannelsResponseSchema,
  RotateChannelCredentialsResponseSchema,
  RotateIngestEndpointCredentialsResponseSchema,
  StringSchema,
  UpdateChannelResponseSchema,
} from '../components'

const t = initTRPC.create()

export const channelsRouter = t.router({
  putChannelsIdConfigureLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          egressAccessLogs: Schema.optionalKey(
            Schema.Struct({
              LogGroupName: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Customize the log group name.',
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
            }).annotate({ description: 'Configure egress access logging.' }),
          ),
          ingressAccessLogs: Schema.optionalKey(
            Schema.Struct({
              LogGroupName: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'Customize the log group name.',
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
            }).annotate({ description: 'Configure ingress access logging.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConfigureLogsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          nextToken: Schema.optionalKey(Schema.String),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListChannelsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'A short text description of the Channel.' }),
          ),
          id: Schema.String.annotate({
            description:
              'The ID of the Channel. The ID must be unique within the region and it\ncannot be changed after a Channel is created.\n',
          }),
          tags: Schema.optionalKey(
            Schema.Record(Schema.String, StringSchema).annotate({
              description: 'A collection of tags associated with a resource',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateChannelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DescribeChannelResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'A short text description of the Channel.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateChannelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeleteChannelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsIdCredentials: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(RotateChannelCredentialsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsIdIngestEndpointsIngestEndpointIdCredentials: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, ingest_endpoint_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RotateIngestEndpointCredentialsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
