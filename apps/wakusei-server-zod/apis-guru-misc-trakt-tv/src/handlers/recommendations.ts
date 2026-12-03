import { os } from '@orpc/server'
import * as z from 'zod'

export const getRecommendationsMovies = os
  .route({
    method: 'GET',
    path: '/recommendations/movies',
    tags: ['Recommendations'],
    summary: 'Get movie recommendations',
    description:
      '#### &#128274; OAuth Required &#10024; Extended Info\n\nMovie recommendations for a user. By default, `10` results are returned. You can send a `limit` to get up to `100` results per page. Set `ignore_collected=true` to filter out movies the user has already collected or `ignore_watchlisted=true` to filter out movies the user has already watchlisted.',
  })
  .input(
    z.object({
      ignore_collected: z.enum(['true', 'false']).exactOptional(),
      ignore_watchlisted: z.enum(['true', 'false']).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRecommendationsMoviesId = os
  .route({
    method: 'DELETE',
    path: '/recommendations/movies/{id}',
    tags: ['Recommendations'],
    summary: 'Hide a movie recommendation',
    description: '#### &#128274; OAuth Required\n\nHide a movie from getting recommended anymore.',
    successStatus: 204,
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecommendationsShows = os
  .route({
    method: 'GET',
    path: '/recommendations/shows',
    tags: ['Recommendations'],
    summary: 'Get show recommendations',
    description:
      '#### &#128274; OAuth Required &#10024; Extended Info\n\nTV show recommendations for a user. By default, `10` results are returned. You can send a `limit` to get up to `100` results per page. Set `ignore_collected=true` to filter out shows the user has already collected or `ignore_watchlisted=true` to filter out shows the user has already watchlisted.',
  })
  .input(
    z.object({
      ignore_collected: z.enum(['true', 'false']).exactOptional(),
      ignore_watchlisted: z.enum(['true', 'false']).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRecommendationsShowsId = os
  .route({
    method: 'DELETE',
    path: '/recommendations/shows/{id}',
    tags: ['Recommendations'],
    summary: 'Hide a show recommendation',
    description: '#### &#128274; OAuth Required\n\nHide a show from getting recommended anymore.',
    successStatus: 204,
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
