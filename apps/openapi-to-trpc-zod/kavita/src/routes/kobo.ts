import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const KoboRouter = t.router({
  getKoboApiKeyV1Initialization: t.procedure.input(z.object({ apiKey: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getKoboApiKeyV1LibrarySync: t.procedure.input(z.object({ apiKey: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getKoboApiKeyV1LibraryBookIdMetadata: t.procedure
    .input(z.object({ bookId: z.string(), apiKey: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKoboApiKeyV1LibraryBookIdState: t.procedure
    .input(z.object({ bookId: z.string(), apiKey: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKoboApiKeyV1LibraryBookIdState: t.procedure
    .input(z.object({ bookId: z.string(), apiKey: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKoboApiKeyV1LibraryBookIdFileEpub: t.procedure
    .input(
      z.object({
        bookId: z.int32(),
        convert: z.boolean().default(true).exactOptional(),
        apiKey: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKoboApiKeyV1BooksThumbnailIdThumbnailWidthHeightIsGreyScaleImageJpg: t.procedure
    .input(
      z.object({
        thumbnailId: z.string(),
        width: z.string(),
        height: z.string(),
        isGreyScale: z.boolean().default(false),
        apiKey: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKoboApiKeyV1BooksThumbnailIdThumbnailWidthHeightQualityIsGreyScaleImageJpg: t.procedure
    .input(
      z.object({
        thumbnailId: z.string(),
        width: z.string(),
        height: z.string(),
        quality: z.string(),
        isGreyScale: z.boolean().default(false),
        apiKey: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKoboApiKeyV1LibraryBookId: t.procedure
    .input(z.object({ bookId: z.string(), apiKey: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKoboApiKeyV1LibraryBookId: t.procedure
    .input(z.object({ bookId: z.string(), apiKey: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKoboApiKeyV1ProductsBookIdReviews: t.procedure
    .input(z.object({ bookId: z.string(), apiKey: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putKoboApiKeyV1ProductsBookIdReviews: t.procedure
    .input(z.object({ bookId: z.string(), apiKey: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKoboApiKeyV1ProductsBookIdRecommendations: t.procedure
    .input(z.object({ bookId: z.string(), apiKey: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKoboApiKeyV1ProductsBooksBookId: t.procedure
    .input(z.object({ bookId: z.string(), apiKey: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKoboApiKeyV1ProductsBookIdNextread: t.procedure
    .input(z.object({ bookId: z.string(), apiKey: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKoboApiKeyV1ProductsBooksSeriesBookId: t.procedure
    .input(z.object({ bookId: z.string(), apiKey: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKoboApiKeyV1ProductsBookIdsPrices: t.procedure
    .input(z.object({ bookIds: z.string(), apiKey: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKoboApiKeyV1UserReviews: t.procedure
    .input(z.object({ ProductIds: z.array(z.string()).exactOptional(), apiKey: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKoboApiKeyV1UserWishlist: t.procedure.input(z.object({ apiKey: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getKoboApiKeyV1AnalyticsGettests: t.procedure
    .input(z.object({ apiKey: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKoboApiKeyV1AnalyticsGettests: t.procedure
    .input(z.object({ apiKey: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
