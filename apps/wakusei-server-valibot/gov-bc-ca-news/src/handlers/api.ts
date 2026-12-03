import { os } from '@orpc/server'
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

export const getApiFacebookPostsByUri = os
  .route({
    method: 'GET',
    path: '/api/FacebookPosts/ByUri',
    tags: ['FacebookPosts'],
    summary: 'Get a Facebook post based on a Uri',
    successDescription: 'Success',
  })
  .input(
    v.object({
      uri: v.optional(v.optional(v.string(), '')),
      'api-version': v.optional(v.string(), '1.0'),
    }),
  )
  .output(FacebookPostSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiHome = os
  .route({
    method: 'GET',
    path: '/api/Home',
    tags: ['Home'],
    summary: 'Returns the top level content for the home page',
    successDescription: 'Success',
  })
  .input(v.object({ 'api-version': v.optional(v.string(), '1.0') }))
  .output(HomeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMinistries = os
  .route({
    method: 'GET',
    path: '/api/Ministries',
    tags: ['Ministries'],
    summary: 'Get all ministries',
    successDescription: 'Success',
  })
  .input(v.object({ 'api-version': v.optional(v.string(), '1.0') }))
  .output(v.array(MinistrySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMinistriesKey = os
  .route({
    method: 'GET',
    path: '/api/Ministries/{key}',
    tags: ['Ministries'],
    summary: 'Get the Ministry associated with the ministry key',
    successDescription: 'Success',
  })
  .input(v.object({ key: v.string(), 'api-version': v.optional(v.string(), '1.0') }))
  .output(MinistrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMinistriesKeyMinister = os
  .route({
    method: 'GET',
    path: '/api/Ministries/{key}/Minister',
    tags: ['Ministries'],
    summary: 'Get the Minister associated with the ministry key',
    successDescription: 'Success',
  })
  .input(v.object({ key: v.string(), 'api-version': v.optional(v.string(), '1.0') }))
  .output(MinisterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNewsletters = os
  .route({
    method: 'GET',
    path: '/api/Newsletters',
    tags: ['Newsletters'],
    summary: 'Get all newsletters',
    successDescription: 'Success',
  })
  .input(v.object({ 'api-version': v.optional(v.string(), '1.0') }))
  .output(v.array(NewsletterSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNewslettersImagesGuid = os
  .route({
    method: 'GET',
    path: '/api/Newsletters/Images/{guid}',
    tags: ['Newsletters'],
    summary:
      'Get the image object reference by of a Newsletter Edition associated with the image guid',
    successDescription: 'Success',
  })
  .input(v.object({ guid: v.string(), 'api-version': v.optional(v.string(), '1.0') }))
  .output(EditionImageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNewslettersNewsletterKey = os
  .route({
    method: 'GET',
    path: '/api/Newsletters/{newsletterKey}',
    tags: ['Newsletters'],
    summary: 'Get a specific newsletter',
    successDescription: 'Success',
  })
  .input(v.object({ newsletterKey: v.string(), 'api-version': v.optional(v.string(), '1.0') }))
  .output(NewsletterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNewslettersNewsletterKeyEditionsEditionKey = os
  .route({
    method: 'GET',
    path: '/api/Newsletters/{newsletterKey}/Editions/{editionKey}',
    tags: ['Newsletters'],
    summary: 'Returns a specific edition of a newsletter',
    successDescription: 'Success',
  })
  .input(
    v.object({
      newsletterKey: v.string(),
      editionKey: v.string(),
      'api-version': v.optional(v.string(), '1.0'),
    }),
  )
  .output(EditionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNewslettersNewsletterKeyEditionsEditionKeyArticlesArticleKey = os
  .route({
    method: 'GET',
    path: '/api/Newsletters/{newsletterKey}/Editions/{editionKey}/Articles/{articleKey}',
    tags: ['Newsletters'],
    summary: 'Get an article belonging to a Newsletter edition',
    successDescription: 'Success',
  })
  .input(
    v.object({
      newsletterKey: v.string(),
      editionKey: v.string(),
      articleKey: v.string(),
      'api-version': v.optional(v.string(), '1.0'),
    }),
  )
  .output(ArticleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPosts = os
  .route({
    method: 'GET',
    path: '/api/Posts',
    tags: ['Posts'],
    summary: 'Get the posts associated with the keys in the list passed in.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      postKeys: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      'api-version': v.optional(v.string(), '1.0'),
    }),
  )
  .output(v.array(PostSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPostsKeysIndexKindIndexKey = os
  .route({
    method: 'GET',
    path: '/api/Posts/Keys/{indexKind}/{indexKey}',
    tags: ['Posts'],
    summary: 'Get all keys for the specified index (newsroom or category)',
    successDescription: 'Success',
  })
  .input(
    v.object({
      indexKind: v.string(),
      indexKey: v.string(),
      postKind: v.optional(v.optional(v.string(), '')),
      count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      'api-version': v.optional(v.string(), '1.0'),
    }),
  )
  .output(v.array(KeyValuePair2Schema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPostsKeysReference = os
  .route({
    method: 'GET',
    path: '/api/Posts/Keys/{reference}',
    tags: ['Posts'],
    summary: 'Get the post key associated with the reference.',
    successDescription: 'Success',
  })
  .input(v.object({ reference: v.string(), 'api-version': v.optional(v.string(), '1.0') }))
  .output(KeyValuePair2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPostsLatestIndexKindIndexKey = os
  .route({
    method: 'GET',
    path: '/api/Posts/Latest/{indexKind}/{indexKey}',
    tags: ['Posts'],
    summary: 'Get the latest posts of postKind for the specified index (default or category)',
    successDescription: 'Success',
  })
  .input(
    v.object({
      indexKind: v.string(),
      indexKey: v.string(),
      postKind: v.optional(v.optional(v.string(), '')),
      count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      'api-version': v.optional(v.string(), '1.0'),
    }),
  )
  .output(v.array(PostSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPostsLatestMediaUriMediaType = os
  .route({
    method: 'GET',
    path: '/api/Posts/LatestMediaUri/{mediaType}',
    tags: ['Posts'],
    summary: 'Gets the latest Social Media post for the social media type passed in.',
    successDescription: 'Success',
  })
  .input(v.object({ mediaType: v.string(), 'api-version': v.optional(v.string(), '1.0') }))
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPostsKey = os
  .route({
    method: 'GET',
    path: '/api/Posts/{key}',
    tags: ['Posts'],
    summary: 'Get the post associated with the key',
    successDescription: 'Success',
  })
  .input(v.object({ key: v.string(), 'api-version': v.optional(v.string(), '1.0') }))
  .output(PostSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiResourceLinks = os
  .route({
    method: 'GET',
    path: '/api/ResourceLinks',
    tags: ['ResourceLinks'],
    summary: 'Get all resource links',
    successDescription: 'Success',
  })
  .input(v.object({ 'api-version': v.optional(v.string(), '1.0') }))
  .output(v.array(ResourceLinkSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSectors = os
  .route({
    method: 'GET',
    path: '/api/Sectors',
    tags: ['Sectors'],
    summary: 'Get all Sectors',
    successDescription: 'Success',
  })
  .input(v.object({ 'api-version': v.optional(v.string(), '1.0') }))
  .output(v.array(SectorSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSectorsKey = os
  .route({
    method: 'GET',
    path: '/api/Sectors/{key}',
    tags: ['Sectors'],
    summary: 'Get the sector associated with the key',
    successDescription: 'Success',
  })
  .input(v.object({ key: v.string(), 'api-version': v.optional(v.string(), '1.0') }))
  .output(SectorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiServices = os
  .route({
    method: 'GET',
    path: '/api/Services',
    tags: ['Services'],
    summary: 'Get all Services',
    successDescription: 'Success',
  })
  .input(v.object({ 'api-version': v.optional(v.string(), '1.0') }))
  .output(v.array(ServiceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiServicesKey = os
  .route({
    method: 'GET',
    path: '/api/Services/{key}',
    tags: ['Services'],
    summary: 'Get the service associated with the passed key',
    successDescription: 'Success',
  })
  .input(v.object({ key: v.string(), 'api-version': v.optional(v.string(), '1.0') }))
  .output(ServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSlides = os
  .route({
    method: 'GET',
    path: '/api/Slides',
    tags: ['Slides'],
    summary: 'Get all Slides',
    successDescription: 'Success',
  })
  .input(v.object({ 'api-version': v.optional(v.string(), '1.0') }))
  .output(v.array(SlideSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSlidesId = os
  .route({
    method: 'GET',
    path: '/api/Slides/{id}',
    tags: ['Slides'],
    summary: 'Get the slide associated to the id',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string(), 'api-version': v.optional(v.string(), '1.0') }))
  .output(SlideSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTags = os
  .route({
    method: 'GET',
    path: '/api/Tags',
    tags: ['Tags'],
    summary: 'Get all Tags',
    successDescription: 'Success',
  })
  .input(v.object({ 'api-version': v.optional(v.string(), '1.0') }))
  .output(v.array(TagSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTagsKey = os
  .route({
    method: 'GET',
    path: '/api/Tags/{key}',
    tags: ['Tags'],
    summary: 'Get the Tag associated with the key',
    successDescription: 'Success',
  })
  .input(v.object({ key: v.string(), 'api-version': v.optional(v.string(), '1.0') }))
  .output(TagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiThemes = os
  .route({
    method: 'GET',
    path: '/api/Themes',
    tags: ['Themes'],
    summary: 'Get all Themes',
    successDescription: 'Success',
  })
  .input(v.object({ 'api-version': v.optional(v.string(), '1.0') }))
  .output(v.array(ThemeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiThemesKey = os
  .route({
    method: 'GET',
    path: '/api/Themes/{key}',
    tags: ['Themes'],
    summary: 'Get the Theme associated with the key',
    successDescription: 'Success',
  })
  .input(v.object({ key: v.string(), 'api-version': v.optional(v.string(), '1.0') }))
  .output(ThemeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
