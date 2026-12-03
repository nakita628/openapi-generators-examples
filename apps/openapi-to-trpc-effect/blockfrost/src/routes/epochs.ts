import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  EpochBlockContentSchema,
  EpochContentArraySchema,
  EpochContentSchema,
  EpochParamContentSchema,
  EpochStakeContentSchema,
  EpochStakePoolContentSchema,
} from '../components'

const t = initTRPC.create()

export const epochsRouter = t.router({
  getEpochsLatest: t.procedure.output(Schema.toStandardSchemaV1(EpochContentSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEpochsLatestParameters: t.procedure
    .output(Schema.toStandardSchemaV1(EpochParamContentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEpochsNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ number: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(EpochContentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEpochsNumberNext: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          number: Schema.Number.check(Schema.isInt()),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(21474836),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EpochContentArraySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEpochsNumberPrevious: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          number: Schema.Number.check(Schema.isInt()),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(21474836),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EpochContentArraySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEpochsNumberStakes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          number: Schema.Number.check(Schema.isInt()),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(21474836),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EpochStakeContentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEpochsNumberStakesPoolId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          number: Schema.Number.check(Schema.isInt()),
          pool_id: Schema.String,
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(21474836),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EpochStakePoolContentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEpochsNumberBlocks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          number: Schema.Number.check(Schema.isInt()),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(21474836),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1))),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('asc')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EpochBlockContentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEpochsNumberBlocksPoolId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          number: Schema.Number.check(Schema.isInt()),
          pool_id: Schema.String,
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(21474836),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1))),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('asc')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EpochBlockContentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEpochsNumberParameters: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ number: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(EpochParamContentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
