import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const assetRouter = t.router({
  getAsset: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          updatedAfter: Schema.String.check(Schema.isPattern(/date-time/)).pipe(
            Schema.withDecodingDefault(Effect.succeed('2015-05-05T00:00:00.000Z')),
          ),
          limit: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          aliases: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssetAssetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetId: Schema.String,
          aliases: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssetAssetIdContributor: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assetId: Schema.String,
          aliases: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
