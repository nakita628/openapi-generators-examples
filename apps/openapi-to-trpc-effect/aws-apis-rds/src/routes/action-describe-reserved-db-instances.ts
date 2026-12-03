import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeReservedDBInstancesRouter = t.router({
  getActionDescribeReservedDBInstances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ReservedDBInstanceId: Schema.optionalKey(Schema.String),
          ReservedDBInstancesOfferingId: Schema.optionalKey(Schema.String),
          DBInstanceClass: Schema.optionalKey(Schema.String),
          Duration: Schema.optionalKey(Schema.String),
          ProductDescription: Schema.optionalKey(Schema.String),
          OfferingType: Schema.optionalKey(Schema.String),
          MultiAZ: Schema.optionalKey(Schema.Boolean),
          LeaseId: Schema.optionalKey(Schema.String),
          Filters: Schema.optionalKey(
            Schema.Array(
              (() => {
                const M0 = FilterSchema
                const M1 = Schema.Unknown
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
          ),
          MaxRecords: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          Marker: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('DescribeReservedDBInstances'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeReservedDBInstances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxRecords: Schema.optionalKey(Schema.String),
          Marker: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('DescribeReservedDBInstances'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
