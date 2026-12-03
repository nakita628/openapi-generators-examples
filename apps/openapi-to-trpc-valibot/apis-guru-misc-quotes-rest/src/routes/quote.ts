import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { QuoteResponseSchema } from '../components'

const t = initTRPC.create()

export const quoteRouter = t.router({
  getQuote: t.procedure
    .input(v.partial(v.object({ id: v.string() })))
    .output(QuoteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQuote: t.procedure
    .input(
      v.object({
        quote: v.string(),
        author: v.optional(v.string()),
        tags: v.optional(v.string()),
        language: v.optional(v.string(), 'en'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuote: t.procedure
    .input(
      v.object({
        quote: v.string(),
        author: v.optional(v.string()),
        tags: v.optional(v.string()),
        language: v.optional(v.string(), 'en'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQuote: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchQuote: t.procedure
    .input(
      v.object({
        id: v.string(),
        quote: v.optional(v.string()),
        author: v.optional(v.string()),
        language: v.optional(v.string(), 'en'),
        tags: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuoteAuthorsPopular: t.procedure
    .input(
      v.object({
        language: v.optional(v.string(), 'en'),
        detailed: v.optional(v.boolean(), false),
        start: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          5,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuoteAuthorsSearch: t.procedure
    .input(
      v.object({
        query: v.optional(v.string()),
        language: v.optional(v.string(), 'en'),
        detailed: v.optional(v.boolean(), false),
        start: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuoteCategoriesPopular: t.procedure
    .input(
      v.object({
        start: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          5,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuoteCategoriesSearch: t.procedure
    .input(
      v.object({
        query: v.optional(v.string(), '0'),
        start: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          2,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQuoteDislike: t.procedure.input(v.object({ quote_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postQuoteDislike: t.procedure.input(v.object({ quote_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteQuoteDislike: t.procedure.input(v.object({ quote_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getQuoteImage: t.procedure
    .input(v.object({ id: v.string(), binary: v.optional(v.boolean(), true) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQuoteImage: t.procedure
    .input(
      v.object({
        quote_id: v.string(),
        bgimage_id: v.optional(v.string(), 'theysaidso_default_background_image'),
        bg_color: v.optional(v.string()),
        font_id: v.optional(v.string(), 'theysaidso_default_font'),
        text_color: v.optional(v.string()),
        text_size: v.optional(v.string()),
        halign: v.optional(v.string(), 'center'),
        valign: v.optional(v.string(), 'center'),
        width: v.optional(v.pipe(v.number(), v.integer())),
        height: v.optional(v.pipe(v.number(), v.integer())),
        branding: v.optional(v.boolean(), false),
        include_transparent_layer: v.optional(v.boolean(), true),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQuoteImage: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postQuoteImageBackground: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteQuoteImageBackground: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getQuoteImageBackgroundList: t.procedure
    .input(v.partial(v.object({ start: v.pipe(v.number(), v.integer()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuoteImageBackgroundSearch: t.procedure
    .input(v.partial(v.object({ query: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuoteImageBackgroundTagsAdd: t.procedure
    .input(v.object({ id: v.string(), tags: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuoteImageBackgroundTagsRemove: t.procedure
    .input(v.object({ id: v.string(), tags: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuoteImageFont: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteQuoteImageFont: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getQuoteImageFontList: t.procedure
    .input(v.partial(v.object({ start: v.pipe(v.number(), v.integer()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuoteImageFontSearch: t.procedure
    .input(v.partial(v.object({ query: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuoteImageFontTagsAdd: t.procedure
    .input(v.object({ id: v.string(), tags: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuoteImageFontTagsRemove: t.procedure
    .input(v.object({ id: v.string(), tags: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuoteImageSearch: t.procedure
    .input(
      v.object({
        category: v.optional(v.string()),
        author: v.optional(v.string()),
        private: v.optional(v.boolean(), false),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQuoteLike: t.procedure.input(v.object({ quote_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postQuoteLike: t.procedure.input(v.object({ quote_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteQuoteLike: t.procedure.input(v.object({ quote_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getQuoteList: t.procedure
    .input(
      v.object({
        start: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuoteRandom: t.procedure
    .input(
      v.object({
        language: v.optional(v.string(), 'en'),
        limit: v.optional(v.pipe(v.number(), v.integer()), 1),
      }),
    )
    .output(QuoteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuoteSearch: t.procedure
    .input(
      v.object({
        category: v.optional(v.string()),
        author: v.optional(v.string()),
        minlength: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          100,
        ),
        maxlength: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          300,
        ),
        query: v.optional(v.string()),
        private: v.optional(v.boolean(), false),
        language: v.optional(v.string(), 'en'),
        limit: v.optional(v.pipe(v.number(), v.integer()), 1),
        sfw: v.optional(v.boolean(), false),
      }),
    )
    .output(QuoteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuoteTagsAdd: t.procedure
    .input(v.object({ id: v.string(), tags: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuoteTagsRemove: t.procedure
    .input(v.object({ id: v.string(), tags: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
