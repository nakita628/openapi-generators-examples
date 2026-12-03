import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ 'uri?': type('string'), 'api-version': type('string') }))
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
  .input(type({ 'api-version': type('string') }))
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
  .input(type({ 'api-version': type('string') }))
  .output(type(MinistrySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMinistriesKey = os
  .route({
    method: 'GET',
    path: '/api/Ministries/{key}',
    tags: ['Ministries'],
    summary: 'Get the Ministry associated with the ministry key',
    successDescription: 'Success',
  })
  .input(type({ key: type('string'), 'api-version': type('string') }))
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
  .input(type({ key: type('string'), 'api-version': type('string') }))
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
  .input(type({ 'api-version': type('string') }))
  .output(type(NewsletterSchema).array())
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
  .input(type({ guid: type('string'), 'api-version': type('string') }))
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
  .input(type({ newsletterKey: type('string'), 'api-version': type('string') }))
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
    type({
      newsletterKey: type('string'),
      editionKey: type('string'),
      'api-version': type('string'),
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
    type({
      newsletterKey: type('string'),
      editionKey: type('string'),
      articleKey: type('string'),
      'api-version': type('string'),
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
    type({
      'postKeys?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'api-version': type('string'),
    }),
  )
  .output(type(PostSchema).array())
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
    type({
      indexKind: type('string'),
      indexKey: type('string'),
      'postKind?': type('string'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'api-version': type('string'),
    }),
  )
  .output(type(KeyValuePair2Schema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPostsKeysReference = os
  .route({
    method: 'GET',
    path: '/api/Posts/Keys/{reference}',
    tags: ['Posts'],
    summary: 'Get the post key associated with the reference.',
    successDescription: 'Success',
  })
  .input(type({ reference: type('string'), 'api-version': type('string') }))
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
    type({
      indexKind: type('string'),
      indexKey: type('string'),
      'postKind?': type('string'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'api-version': type('string'),
    }),
  )
  .output(type(PostSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPostsLatestMediaUriMediaType = os
  .route({
    method: 'GET',
    path: '/api/Posts/LatestMediaUri/{mediaType}',
    tags: ['Posts'],
    summary: 'Gets the latest Social Media post for the social media type passed in.',
    successDescription: 'Success',
  })
  .input(type({ mediaType: type('string'), 'api-version': type('string') }))
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPostsKey = os
  .route({
    method: 'GET',
    path: '/api/Posts/{key}',
    tags: ['Posts'],
    summary: 'Get the post associated with the key',
    successDescription: 'Success',
  })
  .input(type({ key: type('string'), 'api-version': type('string') }))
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
  .input(type({ 'api-version': type('string') }))
  .output(type(ResourceLinkSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSectors = os
  .route({
    method: 'GET',
    path: '/api/Sectors',
    tags: ['Sectors'],
    summary: 'Get all Sectors',
    successDescription: 'Success',
  })
  .input(type({ 'api-version': type('string') }))
  .output(type(SectorSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSectorsKey = os
  .route({
    method: 'GET',
    path: '/api/Sectors/{key}',
    tags: ['Sectors'],
    summary: 'Get the sector associated with the key',
    successDescription: 'Success',
  })
  .input(type({ key: type('string'), 'api-version': type('string') }))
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
  .input(type({ 'api-version': type('string') }))
  .output(type(ServiceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiServicesKey = os
  .route({
    method: 'GET',
    path: '/api/Services/{key}',
    tags: ['Services'],
    summary: 'Get the service associated with the passed key',
    successDescription: 'Success',
  })
  .input(type({ key: type('string'), 'api-version': type('string') }))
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
  .input(type({ 'api-version': type('string') }))
  .output(type(SlideSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSlidesId = os
  .route({
    method: 'GET',
    path: '/api/Slides/{id}',
    tags: ['Slides'],
    summary: 'Get the slide associated to the id',
    successDescription: 'Success',
  })
  .input(type({ id: type('string'), 'api-version': type('string') }))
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
  .input(type({ 'api-version': type('string') }))
  .output(type(TagSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTagsKey = os
  .route({
    method: 'GET',
    path: '/api/Tags/{key}',
    tags: ['Tags'],
    summary: 'Get the Tag associated with the key',
    successDescription: 'Success',
  })
  .input(type({ key: type('string'), 'api-version': type('string') }))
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
  .input(type({ 'api-version': type('string') }))
  .output(type(ThemeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiThemesKey = os
  .route({
    method: 'GET',
    path: '/api/Themes/{key}',
    tags: ['Themes'],
    summary: 'Get the Theme associated with the key',
    successDescription: 'Success',
  })
  .input(type({ key: type('string'), 'api-version': type('string') }))
  .output(ThemeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
