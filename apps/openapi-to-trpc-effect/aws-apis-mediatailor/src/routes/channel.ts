import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  AdBreakSchema,
  ClipRangeSchema,
  CreateChannelResponseSchema,
  CreateProgramResponseSchema,
  DeleteChannelPolicyResponseSchema,
  DeleteChannelResponseSchema,
  DeleteProgramResponseSchema,
  DescribeChannelResponseSchema,
  DescribeProgramResponseSchema,
  GetChannelPolicyResponseSchema,
  GetChannelScheduleResponseSchema,
  PutChannelPolicyResponseSchema,
  RequestOutputItemSchema,
  StartChannelResponseSchema,
  StopChannelResponseSchema,
  StringSchema,
  TransitionSchema,
  UpdateChannelResponseSchema,
  UpdateProgramResponseSchema,
  UpdateProgramTransitionSchema,
} from '../components'

const t = initTRPC.create()

export const channelRouter = t.router({
  getChannelChannelName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ChannelName: Schema.String })))
    .output(Schema.toStandardSchemaV1(DescribeChannelResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelChannelName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ChannelName: Schema.String,
          FillerSlate: Schema.optionalKey(
            Schema.Struct({
              SourceLocationName: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The name of the source location where the slate VOD source is stored.',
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
              VodSourceName: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The slate VOD source name. The VOD source must already exist in a source location before it can be used for slate.',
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
            }).annotate({ description: 'Slate VOD source configuration.' }),
          ),
          Outputs: Schema.Array(RequestOutputItemSchema).annotate({
            description: 'An object that represents an object in the CreateChannel request.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateChannelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelChannelName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ChannelName: Schema.String,
          FillerSlate: Schema.optionalKey(
            Schema.Struct({
              SourceLocationName: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The name of the source location where the slate VOD source is stored.',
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
              VodSourceName: Schema.optionalKey(
                (() => {
                  const M0 = StringSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The slate VOD source name. The VOD source must already exist in a source location before it can be used for slate.',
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
            }).annotate({ description: 'Slate VOD source configuration.' }),
          ),
          Outputs: Schema.Array(RequestOutputItemSchema).annotate({
            description: 'An object that represents an object in the CreateChannel request.',
          }),
          PlaybackMode: Schema.Literals(['LOOP', 'LINEAR']).annotate({
            description:
              '<p>The type of playback mode to use for this channel.</p> <p> <code>LINEAR</code> - The programs in the schedule play once back-to-back in the schedule.</p> <p> <code>LOOP</code> - The programs in the schedule play back-to-back in an endless loop. When the last program in the schedule stops playing, playback loops back to the first program in the schedule.</p>',
          }),
          tags: Schema.optionalKey(
            Schema.Record(Schema.String, StringSchema).annotate({
              description:
                'The tags to assign to the channel. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
            }),
          ),
          Tier: Schema.optionalKey(
            Schema.Literals(['BASIC', 'STANDARD']).annotate({
              description: 'The tier of the channel.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateChannelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelChannelName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ChannelName: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeleteChannelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelChannelNameProgramProgramName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ChannelName: Schema.String, ProgramName: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeProgramResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelChannelNameProgramProgramName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ChannelName: Schema.String,
          ProgramName: Schema.String,
          AdBreaks: Schema.optionalKey(
            Schema.Array(AdBreakSchema).annotate({
              description: 'The ad break configuration settings.',
            }),
          ),
          ScheduleConfiguration: Schema.Struct({
            ClipRange: Schema.optionalKey(
              (() => {
                const M0 = ClipRangeSchema
                const M1 = Schema.Unknown.annotate({
                  description: 'Program clip range configuration.',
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
            Transition: Schema.optionalKey(
              (() => {
                const M0 = UpdateProgramTransitionSchema
                const M1 = Schema.Unknown.annotate({
                  description: 'Program transition configuration.',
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
          }).annotate({ description: 'Schedule configuration parameters.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateProgramResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelChannelNameProgramProgramName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ChannelName: Schema.String,
          ProgramName: Schema.String,
          AdBreaks: Schema.optionalKey(
            Schema.Array(AdBreakSchema).annotate({
              description: 'The ad break configuration settings.',
            }),
          ),
          LiveSourceName: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the LiveSource for this Program.' }),
          ),
          ScheduleConfiguration: Schema.Struct({
            ClipRange: Schema.optionalKey(
              (() => {
                const M0 = ClipRangeSchema
                const M1 = Schema.Unknown.annotate({
                  description: 'Program clip range configuration.',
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
            Transition: Schema.optionalKey(
              (() => {
                const M0 = TransitionSchema
                const M1 = Schema.Unknown.annotate({
                  description: 'Program transition configurations.',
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
              'Schedule configuration parameters. A channel must be stopped before changes can be made to the schedule.',
          }),
          SourceLocationName: Schema.String.annotate({
            description: 'The name of the source location.',
          }),
          VodSourceName: Schema.optionalKey(
            Schema.String.annotate({
              description: "The name that's used to refer to a VOD source.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateProgramResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelChannelNameProgramProgramName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ChannelName: Schema.String, ProgramName: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteProgramResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelChannelNamePolicy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ChannelName: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetChannelPolicyResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelChannelNamePolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ChannelName: Schema.String,
          Policy: Schema.String.annotate({
            description: 'Adds an IAM role that determines the permissions of your channel.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PutChannelPolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelChannelNamePolicy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ChannelName: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeleteChannelPolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelChannelNameSchedule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ChannelName: Schema.String,
          durationMinutes: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          nextToken: Schema.optionalKey(Schema.String),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetChannelScheduleResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelChannelNameStart: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ChannelName: Schema.String })))
    .output(Schema.toStandardSchemaV1(StartChannelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelChannelNameStop: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ChannelName: Schema.String })))
    .output(Schema.toStandardSchemaV1(StopChannelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
