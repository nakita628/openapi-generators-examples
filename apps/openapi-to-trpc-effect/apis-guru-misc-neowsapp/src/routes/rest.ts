import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  NearEarthObjectListSchema,
  NearEarthObjectSchema,
  SentryImpactRiskObjectSchema,
  SentryObjectPagingDtoSchema,
  StatisticsSchema,
} from '../components'

const t = initTRPC.create()

export const restRouter = t.router({
  getRestV1Feed: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.optionalKey(Schema.String),
          end_date: Schema.optionalKey(Schema.String),
          detailed: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NearEarthObjectListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestV1FeedToday: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ detailed: Schema.optionalKey(Schema.Boolean) })),
    )
    .output(Schema.toStandardSchemaV1(NearEarthObjectListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestV1NeoBrowse: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          size: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NearEarthObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestV1NeoSentry: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          is_active: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          size: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SentryObjectPagingDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestV1NeoSentryAsteroidId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ asteroid_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(SentryImpactRiskObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestV1NeoAsteroidId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ asteroid_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(NearEarthObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRestV1Stats: t.procedure.output(Schema.toStandardSchemaV1(StatisticsSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
