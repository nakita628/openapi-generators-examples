import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1EmojiAutoEmojify: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ text: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EmojiSuggestions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ text: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ImagesAnimate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ url: Schema.String, type: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ImagesLogo: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ImagesQuote: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          quote: Schema.String,
          author: Schema.String,
          fontSize: Schema.Number.check(Schema.isInt()),
          quoteFont: Schema.String,
          quoteFontColor: Schema.String,
          authorFont: Schema.String,
          authorFontColor: Schema.String,
          enableHighlight: Schema.Number.check(Schema.isInt()),
          highlightColor: Schema.String,
          bgType: Schema.String,
          backgroundColor: Schema.String,
          gradientType: Schema.String,
          gradientColor1: Schema.String,
          gradientColor2: Schema.String,
          brandLogo: Schema.String,
          animation: Schema.String,
          showQuoteMark: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LinkCta: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1LinkShortLink: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ url: Schema.String, cta: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SearchTrending: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          green: Schema.optionalKey(Schema.Boolean),
          latin: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StatsAutoHashtag: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          post: Schema.String,
          maxHashtags: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(2)),
          ),
          hashtagPosition: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('auto'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StatsHashtagSuggestions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ text: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StatsHistoryHashtag: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ hashtag: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StatsMultipleHashtags: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ tags: Schema.Array(Schema.Unknown) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
