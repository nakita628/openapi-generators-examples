import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.partial(v.object({ data: AnimeFullSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnimeId = os
  .route({
    method: 'GET',
    path: '/anime/{id}',
    tags: ['anime'],
    successDescription: 'Returns anime resource',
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
  .output(v.partial(v.object({ data: AnimeSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnimeIdCharacters = os
  .route({
    method: 'GET',
    path: '/anime/{id}/characters',
    tags: ['anime'],
    successDescription: 'Returns anime characters resource',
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      episode: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.partial(v.object({ data: AnimeEpisodeSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnimeIdNews = os
  .route({
    method: 'GET',
    path: '/anime/{id}/news',
    tags: ['anime'],
    successDescription: 'Returns a list of news articles related to the entry',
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

export const getAnimeIdVideos = os
  .route({
    method: 'GET',
    path: '/anime/{id}/videos',
    tags: ['anime'],
    successDescription: 'Returns videos related to the entry',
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

export const getAnimeIdRecommendations = os
  .route({
    method: 'GET',
    path: '/anime/{id}/recommendations',
    tags: ['anime'],
    successDescription: 'Returns anime recommendations',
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

export const getAnimeIdUserupdates = os
  .route({
    method: 'GET',
    path: '/anime/{id}/userupdates',
    tags: ['anime'],
    successDescription:
      'Returns a list of users who have added/updated/removed the entry on their list',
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

export const getAnimeIdThemes = os
  .route({
    method: 'GET',
    path: '/anime/{id}/themes',
    tags: ['anime'],
    successDescription: 'Returns anime themes',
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

export const getAnimeIdStreaming = os
  .route({
    method: 'GET',
    path: '/anime/{id}/streaming',
    tags: ['anime'],
    successDescription: 'Returns anime streaming links',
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

export const getAnime = os
  .route({
    method: 'GET',
    path: '/anime',
    tags: ['anime'],
    successDescription: 'Returns search results for anime',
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
      type: v.optional(AnimeSearchQueryTypeSchema),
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
      status: v.optional(AnimeSearchQueryStatusSchema),
      rating: v.optional(AnimeSearchQueryRatingSchema),
      sfw: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      genres: v.optional(v.string()),
      genres_exclude: v.optional(v.string()),
      order_by: v.optional(AnimeSearchQueryOrderbySchema),
      sort: v.optional(SearchQuerySortSchema),
      letter: v.optional(v.string()),
      producers: v.optional(v.string()),
      start_date: v.optional(v.string()),
      end_date: v.optional(v.string()),
    }),
  )
  .output(AnimeSearchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
