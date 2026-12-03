import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.object({ data: MangaFullSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMangaId = os
  .route({
    method: 'GET',
    path: '/manga/{id}',
    tags: ['manga'],
    successDescription: 'Returns pictures related to the entry',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.object({ data: MangaSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMangaIdCharacters = os
  .route({
    method: 'GET',
    path: '/manga/{id}/characters',
    tags: ['manga'],
    successDescription: 'Returns manga characters resource',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      filter: z.enum(['all', 'episode', 'other']).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      preliminary: z.stringbool().exactOptional(),
      spoilers: z.stringbool().exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.object({ data: z.array(RelationSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMangaIdExternal = os
  .route({
    method: 'GET',
    path: '/manga/{id}/external',
    tags: ['manga'],
    successDescription: 'Returns manga external links',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      unapproved: z.stringbool().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      q: z.string().exactOptional(),
      type: MangaSearchQueryTypeSchema.exactOptional(),
      score: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      min_score: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      max_score: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      status: MangaSearchQueryStatusSchema.exactOptional(),
      sfw: z.stringbool().exactOptional(),
      genres: z.string().exactOptional(),
      genres_exclude: z.string().exactOptional(),
      order_by: MangaSearchQueryOrderbySchema.exactOptional(),
      sort: SearchQuerySortSchema.exactOptional(),
      letter: z.string().exactOptional(),
      magazines: z.string().exactOptional(),
      start_date: z.string().exactOptional(),
      end_date: z.string().exactOptional(),
    }),
  )
  .output(MangaSearchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
