import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        uri: z.string().default('').exactOptional(),
        'api-version': z.string().default('1.0'),
      }),
    )
    .output(FacebookPostSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHome: t.procedure
    .input(z.object({ 'api-version': z.string().default('1.0') }))
    .output(HomeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMinistries: t.procedure
    .input(z.object({ 'api-version': z.string().default('1.0') }))
    .output(z.array(MinistrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMinistriesKey: t.procedure
    .input(z.object({ key: z.string(), 'api-version': z.string().default('1.0') }))
    .output(MinistrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMinistriesKeyMinister: t.procedure
    .input(z.object({ key: z.string(), 'api-version': z.string().default('1.0') }))
    .output(MinisterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNewsletters: t.procedure
    .input(z.object({ 'api-version': z.string().default('1.0') }))
    .output(z.array(NewsletterSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNewslettersImagesGuid: t.procedure
    .input(z.object({ guid: z.string(), 'api-version': z.string().default('1.0') }))
    .output(EditionImageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNewslettersNewsletterKey: t.procedure
    .input(z.object({ newsletterKey: z.string(), 'api-version': z.string().default('1.0') }))
    .output(NewsletterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNewslettersNewsletterKeyEditionsEditionKey: t.procedure
    .input(
      z.object({
        newsletterKey: z.string(),
        editionKey: z.string(),
        'api-version': z.string().default('1.0'),
      }),
    )
    .output(EditionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNewslettersNewsletterKeyEditionsEditionKeyArticlesArticleKey: t.procedure
    .input(
      z.object({
        newsletterKey: z.string(),
        editionKey: z.string(),
        articleKey: z.string(),
        'api-version': z.string().default('1.0'),
      }),
    )
    .output(ArticleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPosts: t.procedure
    .input(
      z.object({
        postKeys: z.array(z.string()).exactOptional(),
        'api-version': z.string().default('1.0'),
      }),
    )
    .output(z.array(PostSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPostsKeysIndexKindIndexKey: t.procedure
    .input(
      z.object({
        indexKind: z.string(),
        indexKey: z.string(),
        postKind: z.string().default('').exactOptional(),
        count: z.int32().exactOptional(),
        skip: z.int32().exactOptional(),
        'api-version': z.string().default('1.0'),
      }),
    )
    .output(z.array(KeyValuePair2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPostsKeysReference: t.procedure
    .input(z.object({ reference: z.string(), 'api-version': z.string().default('1.0') }))
    .output(KeyValuePair2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPostsLatestIndexKindIndexKey: t.procedure
    .input(
      z.object({
        indexKind: z.string(),
        indexKey: z.string(),
        postKind: z.string().default('').exactOptional(),
        count: z.int32().exactOptional(),
        skip: z.int32().exactOptional(),
        'api-version': z.string().default('1.0'),
      }),
    )
    .output(z.array(PostSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPostsLatestMediaUriMediaType: t.procedure
    .input(z.object({ mediaType: z.string(), 'api-version': z.string().default('1.0') }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPostsKey: t.procedure
    .input(z.object({ key: z.string(), 'api-version': z.string().default('1.0') }))
    .output(PostSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiResourceLinks: t.procedure
    .input(z.object({ 'api-version': z.string().default('1.0') }))
    .output(z.array(ResourceLinkSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSectors: t.procedure
    .input(z.object({ 'api-version': z.string().default('1.0') }))
    .output(z.array(SectorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSectorsKey: t.procedure
    .input(z.object({ key: z.string(), 'api-version': z.string().default('1.0') }))
    .output(SectorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServices: t.procedure
    .input(z.object({ 'api-version': z.string().default('1.0') }))
    .output(z.array(ServiceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiServicesKey: t.procedure
    .input(z.object({ key: z.string(), 'api-version': z.string().default('1.0') }))
    .output(ServiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSlides: t.procedure
    .input(z.object({ 'api-version': z.string().default('1.0') }))
    .output(z.array(SlideSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSlidesId: t.procedure
    .input(z.object({ id: z.string(), 'api-version': z.string().default('1.0') }))
    .output(SlideSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTags: t.procedure
    .input(z.object({ 'api-version': z.string().default('1.0') }))
    .output(z.array(TagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTagsKey: t.procedure
    .input(z.object({ key: z.string(), 'api-version': z.string().default('1.0') }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiThemes: t.procedure
    .input(z.object({ 'api-version': z.string().default('1.0') }))
    .output(z.array(ThemeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiThemesKey: t.procedure
    .input(z.object({ key: z.string(), 'api-version': z.string().default('1.0') }))
    .output(ThemeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
