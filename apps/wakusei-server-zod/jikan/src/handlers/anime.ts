import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AnimeCharactersSchema,
  AnimeEpisodeSchema,
  AnimeEpisodesSchema,
  AnimeFullSchema,
  AnimeNewsSchema,
  AnimeReviewsSchema,
  AnimeSchema,
  AnimeSearchQueryOrderbySchema,
  AnimeSearchQueryRatingSchema,
  AnimeSearchQueryStatusSchema,
  AnimeSearchQueryTypeSchema,
  AnimeSearchSchema,
  AnimeStaffSchema,
  AnimeStatisticsSchema,
  AnimeThemesSchema,
  AnimeUserupdatesSchema,
  AnimeVideosEpisodesSchema,
  AnimeVideosSchema,
  EntryRecommendationsSchema,
  ExternalLinksSchema,
  ForumSchema,
  MoreinfoSchema,
  PicturesVariantsSchema,
  RelationSchema,
  SearchQuerySortSchema,
} from '../components'

export const getAnimeIdFull = os
  .route({
    method: 'GET',
    path: '/anime/{id}/full',
    tags: ['anime'],
    successDescription: 'Returns complete anime resource data',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.object({ data: AnimeFullSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnimeId = os
  .route({
    method: 'GET',
    path: '/anime/{id}',
    tags: ['anime'],
    successDescription: 'Returns anime resource',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.object({ data: AnimeSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnimeIdCharacters = os
  .route({
    method: 'GET',
    path: '/anime/{id}/characters',
    tags: ['anime'],
    successDescription: 'Returns anime characters resource',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(AnimeCharactersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnimeIdStaff = os
  .route({
    method: 'GET',
    path: '/anime/{id}/staff',
    tags: ['anime'],
    successDescription: 'Returns anime staff resource',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(AnimeStaffSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnimeIdEpisodes = os
  .route({
    method: 'GET',
    path: '/anime/{id}/episodes',
    tags: ['anime'],
    successDescription: 'Returns a list of anime episodes',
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
  .output(AnimeEpisodesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnimeIdEpisodesEpisode = os
  .route({
    method: 'GET',
    path: '/anime/{id}/episodes/{episode}',
    tags: ['anime'],
    successDescription: 'Returns a single anime episode resource',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      episode: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.object({ data: AnimeEpisodeSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnimeIdNews = os
  .route({
    method: 'GET',
    path: '/anime/{id}/news',
    tags: ['anime'],
    successDescription: 'Returns a list of news articles related to the entry',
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
  .output(AnimeNewsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnimeIdForum = os
  .route({
    method: 'GET',
    path: '/anime/{id}/forum',
    tags: ['anime'],
    successDescription: 'Returns a list of forum topics related to the entry',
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

export const getAnimeIdVideos = os
  .route({
    method: 'GET',
    path: '/anime/{id}/videos',
    tags: ['anime'],
    successDescription: 'Returns videos related to the entry',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(AnimeVideosSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnimeIdVideosEpisodes = os
  .route({
    method: 'GET',
    path: '/anime/{id}/videos/episodes',
    tags: ['anime'],
    successDescription: 'Returns episode videos related to the entry',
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
  .output(AnimeVideosEpisodesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnimeIdPictures = os
  .route({
    method: 'GET',
    path: '/anime/{id}/pictures',
    tags: ['anime'],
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
  .output(PicturesVariantsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnimeIdStatistics = os
  .route({
    method: 'GET',
    path: '/anime/{id}/statistics',
    tags: ['anime'],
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
  .output(AnimeStatisticsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnimeIdMoreinfo = os
  .route({
    method: 'GET',
    path: '/anime/{id}/moreinfo',
    tags: ['anime'],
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
  .output(MoreinfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnimeIdRecommendations = os
  .route({
    method: 'GET',
    path: '/anime/{id}/recommendations',
    tags: ['anime'],
    successDescription: 'Returns anime recommendations',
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

export const getAnimeIdUserupdates = os
  .route({
    method: 'GET',
    path: '/anime/{id}/userupdates',
    tags: ['anime'],
    successDescription:
      'Returns a list of users who have added/updated/removed the entry on their list',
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
  .output(AnimeUserupdatesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnimeIdReviews = os
  .route({
    method: 'GET',
    path: '/anime/{id}/reviews',
    tags: ['anime'],
    successDescription: 'Returns anime reviews',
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
  .output(AnimeReviewsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnimeIdRelations = os
  .route({
    method: 'GET',
    path: '/anime/{id}/relations',
    tags: ['anime'],
    successDescription: 'Returns anime relations',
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

export const getAnimeIdThemes = os
  .route({
    method: 'GET',
    path: '/anime/{id}/themes',
    tags: ['anime'],
    successDescription: 'Returns anime themes',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(AnimeThemesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnimeIdExternal = os
  .route({
    method: 'GET',
    path: '/anime/{id}/external',
    tags: ['anime'],
    successDescription: 'Returns anime external links',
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

export const getAnimeIdStreaming = os
  .route({
    method: 'GET',
    path: '/anime/{id}/streaming',
    tags: ['anime'],
    successDescription: 'Returns anime streaming links',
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

export const getAnime = os
  .route({
    method: 'GET',
    path: '/anime',
    tags: ['anime'],
    successDescription: 'Returns search results for anime',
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
      type: AnimeSearchQueryTypeSchema.exactOptional(),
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
      status: AnimeSearchQueryStatusSchema.exactOptional(),
      rating: AnimeSearchQueryRatingSchema.exactOptional(),
      sfw: z.stringbool().exactOptional(),
      genres: z.string().exactOptional(),
      genres_exclude: z.string().exactOptional(),
      order_by: AnimeSearchQueryOrderbySchema.exactOptional(),
      sort: SearchQuerySortSchema.exactOptional(),
      letter: z.string().exactOptional(),
      producers: z.string().exactOptional(),
      start_date: z.string().exactOptional(),
      end_date: z.string().exactOptional(),
    }),
  )
  .output(AnimeSearchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
