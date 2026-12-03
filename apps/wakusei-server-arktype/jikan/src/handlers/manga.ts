import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({ 'data?': MangaFullSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMangaId = os
  .route({
    method: 'GET',
    path: '/manga/{id}',
    tags: ['manga'],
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
  .output(type({ 'data?': MangaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMangaIdCharacters = os
  .route({
    method: 'GET',
    path: '/manga/{id}/characters',
    tags: ['manga'],
    successDescription: 'Returns manga characters resource',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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

export const getMangaIdPictures = os
  .route({
    method: 'GET',
    path: '/manga/{id}/pictures',
    tags: ['manga'],
    successDescription: 'Returns a list of manga pictures',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({ 'data?': type(RelationSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMangaIdExternal = os
  .route({
    method: 'GET',
    path: '/manga/{id}/external',
    tags: ['manga'],
    successDescription: 'Returns manga external links',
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

export const getManga = os
  .route({
    method: 'GET',
    path: '/manga',
    tags: ['manga'],
    successDescription: 'Returns search results for manga',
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
      'type?': MangaSearchQueryTypeSchema,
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
      'status?': MangaSearchQueryStatusSchema,
      'sfw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'genres?': type('string'),
      'genres_exclude?': type('string'),
      'order_by?': MangaSearchQueryOrderbySchema,
      'sort?': SearchQuerySortSchema,
      'letter?': type('string'),
      'magazines?': type('string'),
      'start_date?': type('string'),
      'end_date?': type('string'),
    }),
  )
  .output(MangaSearchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
