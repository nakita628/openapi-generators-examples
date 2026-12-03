import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1EmojiAutoEmojify: t.procedure.input(z.object({ text: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1EmojiSuggestions: t.procedure.input(z.object({ text: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ImagesAnimate: t.procedure
    .input(z.object({ url: z.string(), type: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ImagesLogo: t.procedure.input(z.object({ domain: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ImagesQuote: t.procedure
    .input(
      z.object({
        quote: z.string(),
        author: z.string(),
        fontSize: z.int(),
        quoteFont: z.string(),
        quoteFontColor: z.string(),
        authorFont: z.string(),
        authorFontColor: z.string(),
        enableHighlight: z.int(),
        highlightColor: z.string(),
        bgType: z.string(),
        backgroundColor: z.string(),
        gradientType: z.string(),
        gradientColor1: z.string(),
        gradientColor2: z.string(),
        brandLogo: z.string(),
        animation: z.string(),
        showQuoteMark: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LinkCta: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1LinkShortLink: t.procedure.input(z.object({ url: z.string(), cta: z.int() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1SearchTrending: t.procedure
    .input(z.object({ green: z.boolean().exactOptional(), latin: z.boolean().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StatsAutoHashtag: t.procedure
    .input(
      z.object({
        post: z.string(),
        maxHashtags: z.int().default(2).exactOptional(),
        hashtagPosition: z.string().default('auto').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StatsHashtagSuggestions: t.procedure.input(z.object({ text: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1StatsHistoryHashtag: t.procedure.input(z.object({ hashtag: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1StatsMultipleHashtags: t.procedure.input(z.object({ tags: z.array(z.any()) })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
