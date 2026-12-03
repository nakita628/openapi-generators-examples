import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  ArticleSchema,
  EditionImageSchema,
  EditionSchema,
  FacebookPostSchema,
  HomeSchema,
  KeyValuePair2Schema,
  MinisterSchema,
  MinistrySchema,
  NewsletterSchema,
  PostSchema,
  ResourceLinkSchema,
  SectorSchema,
  ServiceSchema,
  SlideSchema,
  TagSchema,
  ThemeSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiFacebookPostsByUri: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uri: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          'api-version': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1.0'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FacebookPostSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHome: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1.0'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HomeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMinistries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1.0'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MinistrySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMinistriesKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String,
          'api-version': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1.0'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MinistrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMinistriesKeyMinister: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String,
          'api-version': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1.0'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MinisterSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNewsletters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1.0'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(NewsletterSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNewslettersImagesGuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          guid: Schema.String,
          'api-version': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1.0'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EditionImageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNewslettersNewsletterKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          newsletterKey: Schema.String,
          'api-version': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1.0'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NewsletterSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNewslettersNewsletterKeyEditionsEditionKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          newsletterKey: Schema.String,
          editionKey: Schema.String,
          'api-version': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1.0'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EditionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNewslettersNewsletterKeyEditionsEditionKeyArticlesArticleKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          newsletterKey: Schema.String,
          editionKey: Schema.String,
          articleKey: Schema.String,
          'api-version': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1.0'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ArticleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPosts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          postKeys: Schema.optionalKey(Schema.Array(Schema.String)),
          'api-version': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1.0'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PostSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPostsKeysIndexKindIndexKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexKind: Schema.String,
          indexKey: Schema.String,
          postKind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          skip: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          'api-version': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1.0'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(KeyValuePair2Schema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPostsKeysReference: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reference: Schema.String,
          'api-version': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1.0'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KeyValuePair2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPostsLatestIndexKindIndexKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexKind: Schema.String,
          indexKey: Schema.String,
          postKind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          skip: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          'api-version': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1.0'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PostSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPostsLatestMediaUriMediaType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mediaType: Schema.String,
          'api-version': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1.0'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPostsKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String,
          'api-version': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1.0'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PostSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiResourceLinks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1.0'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ResourceLinkSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSectors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1.0'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SectorSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSectorsKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String,
          'api-version': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1.0'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SectorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1.0'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ServiceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServicesKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String,
          'api-version': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1.0'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSlides: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1.0'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SlideSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSlidesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          'api-version': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1.0'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SlideSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1.0'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TagSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTagsKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String,
          'api-version': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1.0'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiThemes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1.0'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ThemeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiThemesKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String,
          'api-version': Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1.0'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ThemeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
