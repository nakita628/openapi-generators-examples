import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const KoboRouter = t.router({
  getKoboApiKeyV1Initialization: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKoboApiKeyV1LibrarySync: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKoboApiKeyV1LibraryBookIdMetadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String, apiKey: Schema.String })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKoboApiKeyV1LibraryBookIdState: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String, apiKey: Schema.String })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKoboApiKeyV1LibraryBookIdState: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String, apiKey: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKoboApiKeyV1LibraryBookIdFileEpub: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookId: Schema.Number.check(Schema.isInt32()),
          convert: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          apiKey: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKoboApiKeyV1BooksThumbnailIdThumbnailWidthHeightIsGreyScaleImageJpg: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          thumbnailId: Schema.String,
          width: Schema.String,
          height: Schema.String,
          isGreyScale: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          apiKey: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKoboApiKeyV1BooksThumbnailIdThumbnailWidthHeightQualityIsGreyScaleImageJpg: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          thumbnailId: Schema.String,
          width: Schema.String,
          height: Schema.String,
          quality: Schema.String,
          isGreyScale: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          apiKey: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKoboApiKeyV1LibraryBookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String, apiKey: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKoboApiKeyV1LibraryBookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String, apiKey: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKoboApiKeyV1ProductsBookIdReviews: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String, apiKey: Schema.String })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKoboApiKeyV1ProductsBookIdReviews: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String, apiKey: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKoboApiKeyV1ProductsBookIdRecommendations: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String, apiKey: Schema.String })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKoboApiKeyV1ProductsBooksBookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String, apiKey: Schema.String })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKoboApiKeyV1ProductsBookIdNextread: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String, apiKey: Schema.String })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKoboApiKeyV1ProductsBooksSeriesBookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String, apiKey: Schema.String })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKoboApiKeyV1ProductsBookIdsPrices: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ bookIds: Schema.String, apiKey: Schema.String })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKoboApiKeyV1UserReviews: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ProductIds: Schema.optionalKey(Schema.Array(Schema.String)),
          apiKey: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKoboApiKeyV1UserWishlist: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKoboApiKeyV1AnalyticsGettests: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKoboApiKeyV1AnalyticsGettests: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
