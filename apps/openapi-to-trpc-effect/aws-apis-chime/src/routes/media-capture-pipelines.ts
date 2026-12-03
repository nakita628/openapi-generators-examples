import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  ArtifactsConfigurationSchema,
  CreateMediaCapturePipelineResponseSchema,
  GetMediaCapturePipelineResponseSchema,
  ListMediaCapturePipelinesResponseSchema,
  SourceConfigurationSchema,
} from '../components'

const t = initTRPC.create()

export const mediaCapturePipelinesRouter = t.router({
  getMediaCapturePipelines: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'next-token': Schema.optionalKey(Schema.String),
          'max-results': Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(99),
            ),
          ),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListMediaCapturePipelinesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMediaCapturePipelines: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          SourceType: Schema.Literal('ChimeSdkMeeting').annotate({
            description:
              'Source type from which the media artifacts will be captured. A Chime SDK Meeting is the only supported source.',
          }),
          SourceArn: Schema.String.check(
            Schema.isPattern(/^arn[\/\:\-\_\.a-zA-Z0-9]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ).annotate({
            description: 'ARN of the source from which the media artifacts are captured.',
          }),
          SinkType: Schema.Literal('S3Bucket').annotate({
            description:
              'Destination type to which the media artifacts are saved. You must use an S3 bucket. ',
          }),
          SinkArn: Schema.String.check(
            Schema.isPattern(/^arn[\/\:\-\_\.a-zA-Z0-9]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ).annotate({ description: 'The ARN of the sink type.' }),
          ClientRequestToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[-_a-zA-Z0-9]*/),
              Schema.makeFilter((input) => [...input].length >= 2, {
                expected: 'a string of at least 2 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({
              description:
                'The unique identifier for the client request. The token makes the API request idempotent. Use a different token for different media pipeline requests.',
            }),
          ),
          ChimeSdkMeetingConfiguration: Schema.optionalKey(
            Schema.Struct({
              SourceConfiguration: Schema.optionalKey(
                (() => {
                  const M0 = SourceConfigurationSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The source configuration for a specified media capture pipeline.',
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
              ArtifactsConfiguration: Schema.optionalKey(
                (() => {
                  const M0 = ArtifactsConfigurationSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The configuration for the artifacts in an Amazon Chime SDK meeting.',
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
                'The configuration object of the Amazon Chime SDK meeting for a specified media capture pipeline. <code>SourceType</code> must be <code>ChimeSdkMeeting</code>.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateMediaCapturePipelineResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMediaCapturePipelinesMediaPipelineId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mediaPipelineId: Schema.String.check(
            Schema.isPattern(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetMediaCapturePipelineResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMediaCapturePipelinesMediaPipelineId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mediaPipelineId: Schema.String.check(
            Schema.isPattern(/[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
