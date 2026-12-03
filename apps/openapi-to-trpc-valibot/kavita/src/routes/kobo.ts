import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const KoboRouter = t.router({
  getKoboApiKeyV1Initialization: t.procedure.input(v.object({ apiKey: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getKoboApiKeyV1LibrarySync: t.procedure.input(v.object({ apiKey: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getKoboApiKeyV1LibraryBookIdMetadata: t.procedure
    .input(v.object({ bookId: v.string(), apiKey: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKoboApiKeyV1LibraryBookIdState: t.procedure
    .input(v.object({ bookId: v.string(), apiKey: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKoboApiKeyV1LibraryBookIdState: t.procedure
    .input(v.object({ bookId: v.string(), apiKey: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKoboApiKeyV1LibraryBookIdFileEpub: t.procedure
    .input(
      v.object({
        bookId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        convert: v.optional(v.boolean(), true),
        apiKey: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKoboApiKeyV1BooksThumbnailIdThumbnailWidthHeightIsGreyScaleImageJpg: t.procedure
    .input(
      v.object({
        thumbnailId: v.string(),
        width: v.string(),
        height: v.string(),
        isGreyScale: v.optional(v.boolean(), false),
        apiKey: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKoboApiKeyV1BooksThumbnailIdThumbnailWidthHeightQualityIsGreyScaleImageJpg: t.procedure
    .input(
      v.object({
        thumbnailId: v.string(),
        width: v.string(),
        height: v.string(),
        quality: v.string(),
        isGreyScale: v.optional(v.boolean(), false),
        apiKey: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKoboApiKeyV1LibraryBookId: t.procedure
    .input(v.object({ bookId: v.string(), apiKey: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKoboApiKeyV1LibraryBookId: t.procedure
    .input(v.object({ bookId: v.string(), apiKey: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKoboApiKeyV1ProductsBookIdReviews: t.procedure
    .input(v.object({ bookId: v.string(), apiKey: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKoboApiKeyV1ProductsBookIdReviews: t.procedure
    .input(v.object({ bookId: v.string(), apiKey: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKoboApiKeyV1ProductsBookIdRecommendations: t.procedure
    .input(v.object({ bookId: v.string(), apiKey: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKoboApiKeyV1ProductsBooksBookId: t.procedure
    .input(v.object({ bookId: v.string(), apiKey: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKoboApiKeyV1ProductsBookIdNextread: t.procedure
    .input(v.object({ bookId: v.string(), apiKey: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKoboApiKeyV1ProductsBooksSeriesBookId: t.procedure
    .input(v.object({ bookId: v.string(), apiKey: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKoboApiKeyV1ProductsBookIdsPrices: t.procedure
    .input(v.object({ bookIds: v.string(), apiKey: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKoboApiKeyV1UserReviews: t.procedure
    .input(v.object({ ProductIds: v.optional(v.array(v.string())), apiKey: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKoboApiKeyV1UserWishlist: t.procedure.input(v.object({ apiKey: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getKoboApiKeyV1AnalyticsGettests: t.procedure
    .input(v.object({ apiKey: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKoboApiKeyV1AnalyticsGettests: t.procedure
    .input(v.object({ apiKey: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
