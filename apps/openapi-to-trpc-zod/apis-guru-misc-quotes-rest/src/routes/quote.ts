import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { QuoteResponseSchema } from '../components'

const t = initTRPC.create()

export const quoteRouter = t.router({
  getQuote: t.procedure
    .input(z.object({ id: z.string().exactOptional() }))
    .output(QuoteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQuote: t.procedure
    .input(
      z.object({
        quote: z.string(),
        author: z.string().exactOptional(),
        tags: z.string().exactOptional(),
        language: z.string().default('en').exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuote: t.procedure
    .input(
      z.object({
        quote: z.string(),
        author: z.string().exactOptional(),
        tags: z.string().exactOptional(),
        language: z.string().default('en').exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQuote: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchQuote: t.procedure
    .input(
      z.object({
        id: z.string(),
        quote: z.string().exactOptional(),
        author: z.string().exactOptional(),
        language: z.string().default('en').exactOptional(),
        tags: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuoteAuthorsPopular: t.procedure
    .input(
      z.object({
        language: z.string().default('en').exactOptional(),
        detailed: z.boolean().default(false).exactOptional(),
        start: z.int32().default(0).exactOptional(),
        limit: z.int32().default(5).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuoteAuthorsSearch: t.procedure
    .input(
      z.object({
        query: z.string().exactOptional(),
        language: z.string().default('en').exactOptional(),
        detailed: z.boolean().default(false).exactOptional(),
        start: z.int32().default(0).exactOptional(),
        limit: z.int32().default(1).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuoteCategoriesPopular: t.procedure
    .input(
      z.object({
        start: z.int32().default(0).exactOptional(),
        limit: z.int32().default(5).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuoteCategoriesSearch: t.procedure
    .input(
      z.object({
        query: z.string().default('0').exactOptional(),
        start: z.int32().default(0).exactOptional(),
        limit: z.int32().default(2).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQuoteDislike: t.procedure.input(z.object({ quote_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postQuoteDislike: t.procedure.input(z.object({ quote_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteQuoteDislike: t.procedure.input(z.object({ quote_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getQuoteImage: t.procedure
    .input(z.object({ id: z.string(), binary: z.boolean().default(true).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQuoteImage: t.procedure
    .input(
      z.object({
        quote_id: z.string(),
        bgimage_id: z.string().default('theysaidso_default_background_image').exactOptional(),
        bg_color: z.string().exactOptional(),
        font_id: z.string().default('theysaidso_default_font').exactOptional(),
        text_color: z.string().exactOptional(),
        text_size: z.string().exactOptional(),
        halign: z.string().default('center').exactOptional(),
        valign: z.string().default('center').exactOptional(),
        width: z.int().exactOptional(),
        height: z.int().exactOptional(),
        branding: z.boolean().default(false).exactOptional(),
        include_transparent_layer: z.boolean().default(true).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQuoteImage: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postQuoteImageBackground: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteQuoteImageBackground: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getQuoteImageBackgroundList: t.procedure
    .input(z.object({ start: z.int().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuoteImageBackgroundSearch: t.procedure
    .input(z.object({ query: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuoteImageBackgroundTagsAdd: t.procedure
    .input(z.object({ id: z.string(), tags: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuoteImageBackgroundTagsRemove: t.procedure
    .input(z.object({ id: z.string(), tags: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuoteImageFont: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteQuoteImageFont: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getQuoteImageFontList: t.procedure
    .input(z.object({ start: z.int().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuoteImageFontSearch: t.procedure
    .input(z.object({ query: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuoteImageFontTagsAdd: t.procedure
    .input(z.object({ id: z.string(), tags: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuoteImageFontTagsRemove: t.procedure
    .input(z.object({ id: z.string(), tags: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuoteImageSearch: t.procedure
    .input(
      z.object({
        category: z.string().exactOptional(),
        author: z.string().exactOptional(),
        private: z.boolean().default(false).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQuoteLike: t.procedure.input(z.object({ quote_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postQuoteLike: t.procedure.input(z.object({ quote_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteQuoteLike: t.procedure.input(z.object({ quote_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getQuoteList: t.procedure
    .input(
      z.object({
        start: z.int32().default(0).exactOptional(),
        limit: z.int32().default(10).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuoteRandom: t.procedure
    .input(
      z.object({
        language: z.string().default('en').exactOptional(),
        limit: z.int().default(1).exactOptional(),
      }),
    )
    .output(QuoteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuoteSearch: t.procedure
    .input(
      z.object({
        category: z.string().exactOptional(),
        author: z.string().exactOptional(),
        minlength: z.int32().default(100).exactOptional(),
        maxlength: z.int32().default(300).exactOptional(),
        query: z.string().exactOptional(),
        private: z.boolean().default(false).exactOptional(),
        language: z.string().default('en').exactOptional(),
        limit: z.int().default(1).exactOptional(),
        sfw: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(QuoteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuoteTagsAdd: t.procedure
    .input(z.object({ id: z.string(), tags: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuoteTagsRemove: t.procedure
    .input(z.object({ id: z.string(), tags: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
