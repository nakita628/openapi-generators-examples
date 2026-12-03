import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({ 'data?': AnimeFullSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnimeId = os
  .route({
    method: 'GET',
    path: '/anime/{id}',
    tags: ['anime'],
    successDescription: 'Returns anime resource',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({ 'data?': AnimeSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnimeIdCharacters = os
  .route({
    method: 'GET',
    path: '/anime/{id}/characters',
    tags: ['anime'],
    successDescription: 'Returns anime characters resource',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      episode: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({ 'data?': AnimeEpisodeSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnimeIdNews = os
  .route({
    method: 'GET',
    path: '/anime/{id}/news',
    tags: ['anime'],
    successDescription: 'Returns a list of news articles related to the entry',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': type("'all' | 'episode' | 'other'"),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'preliminary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'spoilers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({ 'data?': type(RelationSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnimeIdThemes = os
  .route({
    method: 'GET',
    path: '/anime/{id}/themes',
    tags: ['anime'],
    successDescription: 'Returns anime themes',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      'unapproved?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'q?': type('string'),
      'type?': AnimeSearchQueryTypeSchema,
      'score?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'min_score?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'max_score?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'status?': AnimeSearchQueryStatusSchema,
      'rating?': AnimeSearchQueryRatingSchema,
      'sfw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'genres?': type('string'),
      'genres_exclude?': type('string'),
      'order_by?': AnimeSearchQueryOrderbySchema,
      'sort?': SearchQuerySortSchema,
      'letter?': type('string'),
      'producers?': type('string'),
      'start_date?': type('string'),
      'end_date?': type('string'),
    }),
  )
  .output(AnimeSearchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
