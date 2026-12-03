import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  ServiceUpdateStatusSchema,
  StringSchema,
  TStampSchema,
  UpdateActionStatusSchema,
} from '../components'

const t = initTRPC.create()

export const ActionDescribeUpdateActionsRouter = t.router({
  getActionDescribeUpdateActions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ServiceUpdateName: Schema.optionalKey(Schema.String),
          ReplicationGroupIds: Schema.optionalKey(
            Schema.Array(StringSchema).check(Schema.isMaxLength(20)),
          ),
          CacheClusterIds: Schema.optionalKey(
            Schema.Array(StringSchema).check(Schema.isMaxLength(20)),
          ),
          Engine: Schema.optionalKey(Schema.String),
          ServiceUpdateStatus: Schema.optionalKey(
            Schema.Array(ServiceUpdateStatusSchema).check(Schema.isMaxLength(3)),
          ),
          ServiceUpdateTimeRange: Schema.optionalKey(
            Schema.Struct({
              StartTime: Schema.optionalKey(
                (() => {
                  const M0 = TStampSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The start time of the time range filter',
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
              EndTime: Schema.optionalKey(
                (() => {
                  const M0 = TStampSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The end time of the time range filter',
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
                'Filters update actions from the service updates that are in available status during the time range.',
            }),
          ),
          UpdateActionStatus: Schema.optionalKey(
            Schema.Array(UpdateActionStatusSchema).check(Schema.isMaxLength(9)),
          ),
          ShowNodeLevelUpdateStatus: Schema.optionalKey(Schema.Boolean),
          MaxRecords: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          Marker: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('DescribeUpdateActions'),
          Version: Schema.Literal('2015-02-02'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeUpdateActions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxRecords: Schema.optionalKey(Schema.String),
          Marker: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('DescribeUpdateActions'),
          Version: Schema.Literal('2015-02-02'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
