import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  EntryRecommendationsSchema,
  ExternalLinksSchema,
  ForumSchema,
  MangaCharactersSchema,
  MangaFullSchema,
  MangaNewsSchema,
  MangaPicturesSchema,
  MangaReviewsSchema,
  MangaSchema,
  MangaSearchQueryOrderbySchema,
  MangaSearchQueryStatusSchema,
  MangaSearchQueryTypeSchema,
  MangaSearchSchema,
  MangaStatisticsSchema,
  MangaUserupdatesSchema,
  MoreinfoSchema,
  RelationSchema,
  SearchQuerySortSchema,
} from '../components'

export const getMangaIdFull = os
  .route({
    method: 'GET',
    path: '/manga/{id}/full',
    tags: ['manga'],
    successDescription: 'Returns complete manga resource data',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.partial(v.object({ data: MangaFullSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMangaId = os
  .route({
    method: 'GET',
    path: '/manga/{id}',
    tags: ['manga'],
    successDescription: 'Returns pictures related to the entry',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.partial(v.object({ data: MangaSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMangaIdCharacters = os
  .route({
    method: 'GET',
    path: '/manga/{id}/characters',
    tags: ['manga'],
    successDescription: 'Returns manga characters resource',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(MangaCharactersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMangaIdNews = os
  .route({
    method: 'GET',
    path: '/manga/{id}/news',
    tags: ['manga'],
    successDescription: 'Returns a list of manga news topics',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(MangaNewsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMangaIdForum = os
  .route({
    method: 'GET',
    path: '/manga/{id}/forum',
    tags: ['manga'],
    successDescription: 'Returns a list of manga forum topics',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      filter: v.optional(v.picklist(['all', 'episode', 'other'])),
    }),
  )
  .output(ForumSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMangaIdPictures = os
  .route({
    method: 'GET',
    path: '/manga/{id}/pictures',
    tags: ['manga'],
    successDescription: 'Returns a list of manga pictures',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(MangaPicturesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMangaIdStatistics = os
  .route({
    method: 'GET',
    path: '/manga/{id}/statistics',
    tags: ['manga'],
    successDescription: 'Returns anime statistics',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(MangaStatisticsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMangaIdMoreinfo = os
  .route({
    method: 'GET',
    path: '/manga/{id}/moreinfo',
    tags: ['manga'],
    successDescription: 'Returns manga moreinfo',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(MoreinfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMangaIdRecommendations = os
  .route({
    method: 'GET',
    path: '/manga/{id}/recommendations',
    tags: ['manga'],
    successDescription: 'Returns manga recommendations',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(EntryRecommendationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMangaIdUserupdates = os
  .route({
    method: 'GET',
    path: '/manga/{id}/userupdates',
    tags: ['manga'],
    successDescription: 'Returns manga user updates',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(MangaUserupdatesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMangaIdReviews = os
  .route({
    method: 'GET',
    path: '/manga/{id}/reviews',
    tags: ['manga'],
    successDescription: 'Returns manga reviews',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      preliminary: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      spoilers: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(MangaReviewsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMangaIdRelations = os
  .route({
    method: 'GET',
    path: '/manga/{id}/relations',
    tags: ['manga'],
    successDescription: 'Returns manga relations',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.partial(v.object({ data: v.array(RelationSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMangaIdExternal = os
  .route({
    method: 'GET',
    path: '/manga/{id}/external',
    tags: ['manga'],
    successDescription: 'Returns manga external links',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(ExternalLinksSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getManga = os
  .route({
    method: 'GET',
    path: '/manga',
    tags: ['manga'],
    successDescription: 'Returns search results for manga',
  })
  .input(
    v.object({
      unapproved: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      q: v.optional(v.string()),
      type: v.optional(MangaSearchQueryTypeSchema),
      score: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      min_score: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      max_score: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      status: v.optional(MangaSearchQueryStatusSchema),
      sfw: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      genres: v.optional(v.string()),
      genres_exclude: v.optional(v.string()),
      order_by: v.optional(MangaSearchQueryOrderbySchema),
      sort: v.optional(SearchQuerySortSchema),
      letter: v.optional(v.string()),
      magazines: v.optional(v.string()),
      start_date: v.optional(v.string()),
      end_date: v.optional(v.string()),
    }),
  )
  .output(MangaSearchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
