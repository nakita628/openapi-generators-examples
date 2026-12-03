import { os } from '@orpc/server'
import { type } from 'arktype'
import { GenreQueryFilterSchema, GenresSchema } from '../components'

export const getGenresAnime = os
  .route({
    method: 'GET',
    path: '/genres/anime',
    tags: ['genres'],
    successDescription: 'Returns entry genres, explicit_genres, themes and demographics',
  })
  .input(type({ 'filter?': GenreQueryFilterSchema }))
  .output(GenresSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGenresManga = os
  .route({
    method: 'GET',
    path: '/genres/manga',
    tags: ['genres'],
    successDescription: 'Returns entry genres, explicit_genres, themes and demographics',
  })
  .input(type({ 'filter?': GenreQueryFilterSchema }))
  .output(GenresSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
