import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  OperationSchema,
  QueryjobProjectResultsSchema,
  QueryjobResultsOverviewSchema,
  QueryjobSchema,
} from '../components'

const t = initTRPC.create()

export const queryjobsRouter = t.router({
  postQueryjobs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          language: Schema.String,
          'project-id': Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).check(Schema.isMinLength(0), Schema.isMaxLength(200)),
          ),
          'projects-list': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryjobsQueryjobId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'queryjob-id': Schema.String })))
    .output(Schema.toStandardSchemaV1(QueryjobSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryjobsQueryjobIdResults: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'queryjob-id': Schema.String,
          start: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QueryjobResultsOverviewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryjobsQueryjobIdResultsProjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'queryjob-id': Schema.String,
          'project-id': Schema.String,
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          nofilter: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QueryjobProjectResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
