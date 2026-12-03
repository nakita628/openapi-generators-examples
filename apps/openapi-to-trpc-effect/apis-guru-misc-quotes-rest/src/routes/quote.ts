import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { QuoteResponseSchema } from '../components'

const t = initTRPC.create()

export const quoteRouter = t.router({
  getQuote: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(QuoteResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQuote: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          quote: Schema.String,
          author: Schema.optionalKey(Schema.String),
          tags: Schema.optionalKey(Schema.String),
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en'))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuote: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          quote: Schema.String,
          author: Schema.optionalKey(Schema.String),
          tags: Schema.optionalKey(Schema.String),
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en'))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQuote: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchQuote: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          quote: Schema.optionalKey(Schema.String),
          author: Schema.optionalKey(Schema.String),
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en'))),
          tags: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuoteAuthorsPopular: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en'))),
          detailed: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          start: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(5)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuoteAuthorsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en'))),
          detailed: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          start: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuoteCategoriesPopular: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(5)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuoteCategoriesSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))),
          start: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(2)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQuoteDislike: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ quote_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuoteDislike: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ quote_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQuoteDislike: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ quote_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuoteImage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          binary: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQuoteImage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          quote_id: Schema.String,
          bgimage_id: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('theysaidso_default_background_image')),
          ),
          bg_color: Schema.optionalKey(Schema.String),
          font_id: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('theysaidso_default_font')),
          ),
          text_color: Schema.optionalKey(Schema.String),
          text_size: Schema.optionalKey(Schema.String),
          halign: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('center'))),
          valign: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('center'))),
          width: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          height: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          branding: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          include_transparent_layer: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQuoteImage: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuoteImageBackground: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteQuoteImageBackground: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuoteImageBackgroundList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ start: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuoteImageBackgroundSearch: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.optionalKey(Schema.String) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuoteImageBackgroundTagsAdd: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, tags: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuoteImageBackgroundTagsRemove: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, tags: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuoteImageFont: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteQuoteImageFont: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuoteImageFontList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ start: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuoteImageFontSearch: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.optionalKey(Schema.String) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuoteImageFontTagsAdd: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, tags: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuoteImageFontTagsRemove: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, tags: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuoteImageSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          category: Schema.optionalKey(Schema.String),
          author: Schema.optionalKey(Schema.String),
          private: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQuoteLike: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ quote_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuoteLike: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ quote_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQuoteLike: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ quote_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuoteList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuoteRandom: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en'))),
          limit: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QuoteResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuoteSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          category: Schema.optionalKey(Schema.String),
          author: Schema.optionalKey(Schema.String),
          minlength: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          maxlength: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(300)),
          ),
          query: Schema.optionalKey(Schema.String),
          private: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en'))),
          limit: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          sfw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QuoteResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuoteTagsAdd: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, tags: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuoteTagsRemove: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, tags: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
