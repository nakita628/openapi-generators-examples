import { os } from '@orpc/server'
import { type } from 'arktype'

export const getOndemandGenres = os
  .route({
    method: 'GET',
    path: '/ondemand/genres',
    tags: ['On Demand\\Genres'],
    summary: 'Get all On Demand genres',
    description: 'Information about this method appears below.',
    successDescription: 'The On Demand genres were returned.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOndemandGenresGenreId = os
  .route({
    method: 'GET',
    path: '/ondemand/genres/{genre_id}',
    tags: ['On Demand\\Genres'],
    summary: 'Get a specific On Demand genre',
    description: 'Information about this method appears below.',
    successDescription: 'The On Demand genre was returned.',
  })
  .input(type({ genre_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOndemandGenresGenreIdPages = os
  .route({
    method: 'GET',
    path: '/ondemand/genres/{genre_id}/pages',
    tags: ['On Demand\\Genres'],
    summary: 'Get all the On Demand pages in a genre',
    description: 'This method returns all the On Demand pages that are in a specific genre.',
    successDescription: 'The On Demand pages were returned.',
  })
  .input(
    type({
      genre_id: type('string'),
      'direction?': type("'asc' | 'desc'"),
      'filter?': type("'country' | 'my_region'"),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'query?': type('string'),
      'sort?': type("'alphabetical' | 'date' | 'name' | 'publish.time' | 'videos'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOndemandGenresGenreIdPagesOndemandId = os
  .route({
    method: 'GET',
    path: '/ondemand/genres/{genre_id}/pages/{ondemand_id}',
    tags: ['On Demand\\Genres'],
    summary: 'Get a specific On Demand page in a genre',
    description: 'Check whether a genre contains an On Demand page.',
    successDescription: 'The On Demand page belongs to the genre.',
  })
  .input(
    type({
      genre_id: type('string'),
      ondemand_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOndemandPagesOndemandId = os
  .route({
    method: 'GET',
    path: '/ondemand/pages/{ondemand_id}',
    tags: ['On Demand\\Essentials'],
    summary: 'Get a specific On Demand page',
    description: 'Information about this method appears below.',
    successDescription: 'The On Demand page was returned.',
  })
  .input(
    type({
      ondemand_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOndemandPagesOndemandId = os
  .route({
    method: 'DELETE',
    path: '/ondemand/pages/{ondemand_id}',
    tags: ['On Demand\\Essentials'],
    summary: 'Delete a draft of an On Demand page',
    description: 'Information about this method appears below.',
    successStatus: 204,
    successDescription: 'The page draft was deleted.',
  })
  .input(
    type({
      ondemand_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOndemandPagesOndemandId = os
  .route({
    method: 'PATCH',
    path: '/ondemand/pages/{ondemand_id}',
    tags: ['On Demand\\Essentials'],
    summary: 'Edit an On Demand page',
    description: 'Enable preorders or publish the page.',
    successDescription: 'The On Demand page was edited.',
  })
  .input(
    type({
      ondemand_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOndemandPagesOndemandIdBackgrounds = os
  .route({
    method: 'GET',
    path: '/ondemand/pages/{ondemand_id}/backgrounds',
    tags: ['On Demand\\Backgrounds'],
    summary: 'Get all the backgrounds of an On Demand page',
    description: 'Information about this method appears below.',
    successDescription: 'The background images were returned.',
  })
  .input(
    type({
      ondemand_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOndemandPagesOndemandIdBackgrounds = os
  .route({
    method: 'POST',
    path: '/ondemand/pages/{ondemand_id}/backgrounds',
    tags: ['On Demand\\Backgrounds'],
    summary: 'Add a background to an On Demand page',
    description: 'Information about this method appears below.',
    successDescription: 'The background was created.',
  })
  .input(
    type({
      ondemand_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOndemandPagesOndemandIdBackgroundsBackgroundId = os
  .route({
    method: 'GET',
    path: '/ondemand/pages/{ondemand_id}/backgrounds/{background_id}',
    tags: ['On Demand\\Backgrounds'],
    summary: 'Get a specific background of an On Demand page',
    description: 'Information about this method appears below.',
    successDescription: 'The background image was returned.',
  })
  .input(
    type({
      background_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      ondemand_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOndemandPagesOndemandIdBackgroundsBackgroundId = os
  .route({
    method: 'DELETE',
    path: '/ondemand/pages/{ondemand_id}/backgrounds/{background_id}',
    tags: ['On Demand\\Backgrounds'],
    summary: 'Remove a background from an On Demand page',
    description: 'Information about this method appears below.',
    successStatus: 204,
    successDescription: 'The background image was deleted.',
  })
  .input(
    type({
      background_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      ondemand_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOndemandPagesOndemandIdBackgroundsBackgroundId = os
  .route({
    method: 'PATCH',
    path: '/ondemand/pages/{ondemand_id}/backgrounds/{background_id}',
    tags: ['On Demand\\Backgrounds'],
    summary: 'Edit a background of an On Demand page',
    description: 'Information about this method appears below.',
    successDescription: 'The background was edited.',
  })
  .input(
    type({
      background_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      ondemand_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOndemandPagesOndemandIdGenres = os
  .route({
    method: 'GET',
    path: '/ondemand/pages/{ondemand_id}/genres',
    tags: ['On Demand\\Genres'],
    summary: 'Get all the genres of an On Demand page',
    description: 'Information about this method appears below.',
    successDescription: 'The genres were returned.',
  })
  .input(
    type({
      ondemand_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOndemandPagesOndemandIdGenresGenreId = os
  .route({
    method: 'GET',
    path: '/ondemand/pages/{ondemand_id}/genres/{genre_id}',
    tags: ['On Demand\\Genres'],
    summary: 'Check whether an On Demand page belongs to a genre',
    description: 'Information about this method appears below.',
    successDescription: "The On Demand page's genre was returned.",
  })
  .input(
    type({
      genre_id: type('string'),
      ondemand_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOndemandPagesOndemandIdGenresGenreId = os
  .route({
    method: 'PUT',
    path: '/ondemand/pages/{ondemand_id}/genres/{genre_id}',
    tags: ['On Demand\\Genres'],
    summary: 'Add a genre to an On Demand page',
    description: 'Information about this method appears below.',
    successStatus: 201,
    successDescription: 'The genre was added.',
  })
  .input(
    type({
      genre_id: type('string'),
      ondemand_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOndemandPagesOndemandIdGenresGenreId = os
  .route({
    method: 'DELETE',
    path: '/ondemand/pages/{ondemand_id}/genres/{genre_id}',
    tags: ['On Demand\\Genres'],
    summary: 'Remove a genre from an On Demand page',
    description: 'Information about this method appears below.',
    successStatus: 204,
    successDescription: 'The On Demand genre was deleted.',
  })
  .input(
    type({
      genre_id: type('string'),
      ondemand_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOndemandPagesOndemandIdLikes = os
  .route({
    method: 'GET',
    path: '/ondemand/pages/{ondemand_id}/likes',
    tags: ['Likes\\Essentials'],
    summary: 'Get all the users who have liked a video on an On Demand page',
    description:
      'This method gets all the users who have liked a particular video on an On Demand page.',
    successDescription: 'The users were returned.',
  })
  .input(
    type({
      ondemand_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'direction?': type("'asc' | 'desc'"),
      'filter?': type("'extra' | 'main' | 'trailer'"),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'sort?': type("'alphabetical' | 'date'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOndemandPagesOndemandIdPictures = os
  .route({
    method: 'GET',
    path: '/ondemand/pages/{ondemand_id}/pictures',
    tags: ['On Demand\\Posters'],
    summary: 'Get all the posters of an On Demand page',
    description: 'Information about this method appears below.',
    successDescription: 'The posters were returned.',
  })
  .input(
    type({
      ondemand_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOndemandPagesOndemandIdPictures = os
  .route({
    method: 'POST',
    path: '/ondemand/pages/{ondemand_id}/pictures',
    tags: ['On Demand\\Posters'],
    summary: 'Add a poster to an On Demand page',
    description: 'Information about this method appears below.',
    successStatus: 201,
    successDescription: 'The poster was added.',
  })
  .input(
    type({
      ondemand_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOndemandPagesOndemandIdPicturesPosterId = os
  .route({
    method: 'GET',
    path: '/ondemand/pages/{ondemand_id}/pictures/{poster_id}',
    tags: ['On Demand\\Posters'],
    summary: 'Get a specific poster of an On Demand page',
    description: 'Information about this method appears below.',
    successDescription: 'The poster was returned.',
  })
  .input(
    type({
      ondemand_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      poster_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOndemandPagesOndemandIdPicturesPosterId = os
  .route({
    method: 'PATCH',
    path: '/ondemand/pages/{ondemand_id}/pictures/{poster_id}',
    tags: ['On Demand\\Posters'],
    summary: 'Edit a poster of an On Demand page',
    description: 'Information about this method appears below.',
    successDescription: 'The poster was edited.',
  })
  .input(
    type({
      ondemand_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      poster_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOndemandPagesOndemandIdPromotions = os
  .route({
    method: 'GET',
    path: '/ondemand/pages/{ondemand_id}/promotions',
    tags: ['On Demand\\Promotions'],
    summary: 'Get all the promotions on an On Demand page',
    description: 'Information about this method appears below.',
    successDescription: 'The promotions were returned.',
  })
  .input(
    type({
      ondemand_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      filter: type("'batch' | 'default' | 'single' | 'vip'"),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOndemandPagesOndemandIdPromotions = os
  .route({
    method: 'POST',
    path: '/ondemand/pages/{ondemand_id}/promotions',
    tags: ['On Demand\\Promotions'],
    summary: 'Add a promotion to an On Demand page',
    description: 'Information about this method appears below.',
    successDescription: 'The promotion was added.',
  })
  .input(
    type({
      ondemand_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOndemandPagesOndemandIdPromotionsPromotionId = os
  .route({
    method: 'GET',
    path: '/ondemand/pages/{ondemand_id}/promotions/{promotion_id}',
    tags: ['On Demand\\Promotions'],
    summary: 'Get a specific promotion on an On Demand page',
    description: 'Information about this method appears below.',
    successDescription: 'The promotion was returned.',
  })
  .input(
    type({
      ondemand_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      promotion_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOndemandPagesOndemandIdPromotionsPromotionId = os
  .route({
    method: 'DELETE',
    path: '/ondemand/pages/{ondemand_id}/promotions/{promotion_id}',
    tags: ['On Demand\\Promotions'],
    summary: 'Remove a promotion from an On Demand page',
    description: 'Information about this method appears below.',
    successStatus: 204,
    successDescription: 'The promotion was deleted.',
  })
  .input(
    type({
      ondemand_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      promotion_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOndemandPagesOndemandIdPromotionsPromotionIdCodes = os
  .route({
    method: 'GET',
    path: '/ondemand/pages/{ondemand_id}/promotions/{promotion_id}/codes',
    tags: ['On Demand\\Promotions'],
    summary: 'Get all the codes of a promotion on an On Demand page',
    description: 'This method returns all the codes of a promotion on an On Demand page.',
    successDescription: 'The codes were returned.',
  })
  .input(
    type({
      ondemand_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      promotion_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOndemandPagesOndemandIdRegions = os
  .route({
    method: 'GET',
    path: '/ondemand/pages/{ondemand_id}/regions',
    tags: ['On Demand\\Regions'],
    summary: 'Get all the regions of an On Demand page',
    description: 'Information about this method appears below.',
    successDescription: 'The regions were returned.',
  })
  .input(
    type({
      ondemand_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOndemandPagesOndemandIdRegions = os
  .route({
    method: 'PUT',
    path: '/ondemand/pages/{ondemand_id}/regions',
    tags: ['On Demand\\Regions'],
    summary: 'Add a list of regions to an On Demand page',
    description: 'Information about this method appears below.',
    successDescription: 'The list of regions was set.',
  })
  .input(
    type({
      ondemand_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOndemandPagesOndemandIdRegions = os
  .route({
    method: 'DELETE',
    path: '/ondemand/pages/{ondemand_id}/regions',
    tags: ['On Demand\\Regions'],
    summary: 'Remove a list of regions from an On Demand page',
    description: 'Information about this method appears below.',
    successDescription: 'The On Demand regions were deleted.',
  })
  .input(
    type({
      ondemand_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOndemandPagesOndemandIdRegionsCountry = os
  .route({
    method: 'GET',
    path: '/ondemand/pages/{ondemand_id}/regions/{country}',
    tags: ['On Demand\\Regions'],
    summary: 'Get a specific region of an On Demand page',
    description: 'Checks whether an On Demand page belongs to a region.',
    successDescription: "The On Demand page's region was returned.",
  })
  .input(
    type({
      country: type('string'),
      ondemand_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOndemandPagesOndemandIdRegionsCountry = os
  .route({
    method: 'PUT',
    path: '/ondemand/pages/{ondemand_id}/regions/{country}',
    tags: ['On Demand\\Regions'],
    summary: 'Add a specific region to an On Demand page',
    description: 'Information about this method appears below.',
    successStatus: 201,
    successDescription: 'The region was added.',
  })
  .input(
    type({
      country: type('string'),
      ondemand_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOndemandPagesOndemandIdRegionsCountry = os
  .route({
    method: 'DELETE',
    path: '/ondemand/pages/{ondemand_id}/regions/{country}',
    tags: ['On Demand\\Regions'],
    summary: 'Remove a specific region from an On Demand page',
    description: 'Information about this method appears below.',
    successStatus: 204,
    successDescription: 'The On Demand region was deleted.',
  })
  .input(
    type({
      country: type('string'),
      ondemand_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOndemandPagesOndemandIdSeasons = os
  .route({
    method: 'GET',
    path: '/ondemand/pages/{ondemand_id}/seasons',
    tags: ['On Demand\\Seasons'],
    summary: 'Get all the seasons on an On Demand page',
    description: 'Information about this method appears below.',
    successDescription: 'The seasons were returned.',
  })
  .input(
    type({
      ondemand_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'direction?': type("'asc' | 'desc'"),
      'filter?': type("'viewable'"),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'sort?': type("'date' | 'manual'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOndemandPagesOndemandIdSeasonsSeasonId = os
  .route({
    method: 'GET',
    path: '/ondemand/pages/{ondemand_id}/seasons/{season_id}',
    tags: ['On Demand\\Seasons'],
    summary: 'Get a specific season on an On Demand page',
    description: 'Information about this method appears below.',
    successDescription: 'The season was returned.',
  })
  .input(
    type({
      ondemand_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      season_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOndemandPagesOndemandIdSeasonsSeasonIdVideos = os
  .route({
    method: 'GET',
    path: '/ondemand/pages/{ondemand_id}/seasons/{season_id}/videos',
    tags: ['On Demand\\Seasons'],
    summary: 'Get all the videos in a season on an On Demand page',
    description: 'Information about this method appears below.',
    successDescription: 'The videos were returned.',
  })
  .input(
    type({
      ondemand_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      season_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'filter?': type("'viewable'"),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'sort?': type("'date' | 'default' | 'manual' | 'name' | 'purchase_time' | 'release_date'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOndemandPagesOndemandIdVideos = os
  .route({
    method: 'GET',
    path: '/ondemand/pages/{ondemand_id}/videos',
    tags: ['On Demand\\Videos'],
    summary: 'Get all the videos on an On Demand page',
    description: 'Information about this method appears below.',
    successDescription: '* The videos were returned.\n* The videos were returned.',
  })
  .input(
    type({
      ondemand_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'direction?': type("'asc' | 'desc'"),
      'filter?': type(
        "'all' | 'buy' | 'expiring_soon' | 'extra' | 'main' | 'main.viewable' | 'rent' | 'trailer' | 'unwatched' | 'viewable' | 'watched'",
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'sort?': type(
        "'date' | 'default' | 'episode' | 'manual' | 'name' | 'purchase_time' | 'release_date'",
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOndemandPagesOndemandIdVideosVideoId = os
  .route({
    method: 'GET',
    path: '/ondemand/pages/{ondemand_id}/videos/{video_id}',
    tags: ['On Demand\\Videos'],
    summary: 'Get a specific video on an On Demand page',
    description: 'Information about this method appears below.',
    successDescription: 'The video is on the On Demand page.',
  })
  .input(
    type({
      ondemand_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      video_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOndemandPagesOndemandIdVideosVideoId = os
  .route({
    method: 'PUT',
    path: '/ondemand/pages/{ondemand_id}/videos/{video_id}',
    tags: ['On Demand\\Videos'],
    summary: 'Add a video to an On Demand page',
    description: 'Information about this method appears below.',
    successDescription: 'The video was added.',
  })
  .input(
    type({
      ondemand_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      video_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOndemandPagesOndemandIdVideosVideoId = os
  .route({
    method: 'DELETE',
    path: '/ondemand/pages/{ondemand_id}/videos/{video_id}',
    tags: ['On Demand\\Videos'],
    summary: 'Remove a video from an On Demand page',
    description: 'Information about this method appears below.',
    successStatus: 204,
    successDescription: 'The video was deleted.',
  })
  .input(
    type({
      ondemand_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      video_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOndemandRegions = os
  .route({
    method: 'GET',
    path: '/ondemand/regions',
    tags: ['On Demand\\Regions'],
    summary: 'Get all the On Demand regions',
    description: 'Information about this method appears below.',
    successDescription: 'The On Demand regions were returned.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOndemandRegionsCountry = os
  .route({
    method: 'GET',
    path: '/ondemand/regions/{country}',
    tags: ['On Demand\\Regions'],
    summary: 'Get a specific On Demand region',
    description: 'Information about this method appears below.',
    successDescription: 'The On Demand region was returned.',
  })
  .input(type({ country: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
