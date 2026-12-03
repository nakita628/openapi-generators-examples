import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const catalogueRouter = t.router({
  getCatalogue: t.procedure.output(Schema.toStandardSchemaV1(Schema.Struct({}))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCatalogueCatalogueId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ catalogueId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogueCatalogueIdAsset: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          catalogueId: Schema.String,
          title: Schema.optionalKey(Schema.String),
          start: Schema.String.check(Schema.isPattern(/date-time/)).pipe(
            Schema.withDecodingDefault(Effect.succeed('2015-05-05T00:00:00')),
          ),
          end: Schema.String.check(Schema.isPattern(/date-time/)).pipe(
            Schema.withDecodingDefault(Effect.succeed('2015-05-06T00:00:00')),
          ),
          updatedAfter: Schema.String.check(Schema.isPattern(/date-time/)).pipe(
            Schema.withDecodingDefault(Effect.succeed('2015-05-06T00:00:00')),
          ),
          limit: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(500))),
          aliases: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogueCatalogueIdAssetAssetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ catalogueId: Schema.String, assetId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
