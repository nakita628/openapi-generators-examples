import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({ uri: v.optional(v.string(), ''), 'api-version': v.optional(v.string(), '1.0') }),
    )
    .output(FacebookPostSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHome: t.procedure
    .input(v.object({ 'api-version': v.optional(v.string(), '1.0') }))
    .output(HomeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMinistries: t.procedure
    .input(v.object({ 'api-version': v.optional(v.string(), '1.0') }))
    .output(v.array(MinistrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMinistriesKey: t.procedure
    .input(v.object({ key: v.string(), 'api-version': v.optional(v.string(), '1.0') }))
    .output(MinistrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMinistriesKeyMinister: t.procedure
    .input(v.object({ key: v.string(), 'api-version': v.optional(v.string(), '1.0') }))
    .output(MinisterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNewsletters: t.procedure
    .input(v.object({ 'api-version': v.optional(v.string(), '1.0') }))
    .output(v.array(NewsletterSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNewslettersImagesGuid: t.procedure
    .input(v.object({ guid: v.string(), 'api-version': v.optional(v.string(), '1.0') }))
    .output(EditionImageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNewslettersNewsletterKey: t.procedure
    .input(v.object({ newsletterKey: v.string(), 'api-version': v.optional(v.string(), '1.0') }))
    .output(NewsletterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNewslettersNewsletterKeyEditionsEditionKey: t.procedure
    .input(
      v.object({
        newsletterKey: v.string(),
        editionKey: v.string(),
        'api-version': v.optional(v.string(), '1.0'),
      }),
    )
    .output(EditionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNewslettersNewsletterKeyEditionsEditionKeyArticlesArticleKey: t.procedure
    .input(
      v.object({
        newsletterKey: v.string(),
        editionKey: v.string(),
        articleKey: v.string(),
        'api-version': v.optional(v.string(), '1.0'),
      }),
    )
    .output(ArticleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPosts: t.procedure
    .input(
      v.object({
        postKeys: v.optional(v.array(v.string())),
        'api-version': v.optional(v.string(), '1.0'),
      }),
    )
    .output(v.array(PostSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPostsKeysIndexKindIndexKey: t.procedure
    .input(
      v.object({
        indexKind: v.string(),
        indexKey: v.string(),
        postKind: v.optional(v.string(), ''),
        count: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        skip: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        'api-version': v.optional(v.string(), '1.0'),
      }),
    )
    .output(v.array(KeyValuePair2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPostsKeysReference: t.procedure
    .input(v.object({ reference: v.string(), 'api-version': v.optional(v.string(), '1.0') }))
    .output(KeyValuePair2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPostsLatestIndexKindIndexKey: t.procedure
    .input(
      v.object({
        indexKind: v.string(),
        indexKey: v.string(),
        postKind: v.optional(v.string(), ''),
        count: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        skip: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        'api-version': v.optional(v.string(), '1.0'),
      }),
    )
    .output(v.array(PostSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPostsLatestMediaUriMediaType: t.procedure
    .input(v.object({ mediaType: v.string(), 'api-version': v.optional(v.string(), '1.0') }))
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPostsKey: t.procedure
    .input(v.object({ key: v.string(), 'api-version': v.optional(v.string(), '1.0') }))
    .output(PostSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiResourceLinks: t.procedure
    .input(v.object({ 'api-version': v.optional(v.string(), '1.0') }))
    .output(v.array(ResourceLinkSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSectors: t.procedure
    .input(v.object({ 'api-version': v.optional(v.string(), '1.0') }))
    .output(v.array(SectorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSectorsKey: t.procedure
    .input(v.object({ key: v.string(), 'api-version': v.optional(v.string(), '1.0') }))
    .output(SectorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServices: t.procedure
    .input(v.object({ 'api-version': v.optional(v.string(), '1.0') }))
    .output(v.array(ServiceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServicesKey: t.procedure
    .input(v.object({ key: v.string(), 'api-version': v.optional(v.string(), '1.0') }))
    .output(ServiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSlides: t.procedure
    .input(v.object({ 'api-version': v.optional(v.string(), '1.0') }))
    .output(v.array(SlideSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSlidesId: t.procedure
    .input(v.object({ id: v.string(), 'api-version': v.optional(v.string(), '1.0') }))
    .output(SlideSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTags: t.procedure
    .input(v.object({ 'api-version': v.optional(v.string(), '1.0') }))
    .output(v.array(TagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTagsKey: t.procedure
    .input(v.object({ key: v.string(), 'api-version': v.optional(v.string(), '1.0') }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiThemes: t.procedure
    .input(v.object({ 'api-version': v.optional(v.string(), '1.0') }))
    .output(v.array(ThemeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiThemesKey: t.procedure
    .input(v.object({ key: v.string(), 'api-version': v.optional(v.string(), '1.0') }))
    .output(ThemeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
