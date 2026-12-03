import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1EmojiAutoEmojify: t.procedure.input(v.object({ text: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1EmojiSuggestions: t.procedure.input(v.object({ text: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ImagesAnimate: t.procedure
    .input(v.object({ url: v.string(), type: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ImagesLogo: t.procedure.input(v.object({ domain: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ImagesQuote: t.procedure
    .input(
      v.object({
        quote: v.string(),
        author: v.string(),
        fontSize: v.pipe(v.number(), v.integer()),
        quoteFont: v.string(),
        quoteFontColor: v.string(),
        authorFont: v.string(),
        authorFontColor: v.string(),
        enableHighlight: v.pipe(v.number(), v.integer()),
        highlightColor: v.string(),
        bgType: v.string(),
        backgroundColor: v.string(),
        gradientType: v.string(),
        gradientColor1: v.string(),
        gradientColor2: v.string(),
        brandLogo: v.string(),
        animation: v.string(),
        showQuoteMark: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LinkCta: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1LinkShortLink: t.procedure
    .input(v.object({ url: v.string(), cta: v.pipe(v.number(), v.integer()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SearchTrending: t.procedure
    .input(v.partial(v.object({ green: v.boolean(), latin: v.boolean() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StatsAutoHashtag: t.procedure
    .input(
      v.object({
        post: v.string(),
        maxHashtags: v.optional(v.pipe(v.number(), v.integer()), 2),
        hashtagPosition: v.optional(v.string(), 'auto'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StatsHashtagSuggestions: t.procedure.input(v.object({ text: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1StatsHistoryHashtag: t.procedure.input(v.object({ hashtag: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1StatsMultipleHashtags: t.procedure.input(v.object({ tags: v.array(v.any()) })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
