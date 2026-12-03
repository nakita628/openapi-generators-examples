import { os } from '@orpc/server'
import * as v from 'valibot'
import { GenreQueryFilterSchema, GenresSchema } from '../components'

export const getGenresAnime = os
  .route({
    method: 'GET',
    path: '/genres/anime',
    tags: ['genres'],
    successDescription: 'Returns entry genres, explicit_genres, themes and demographics',
  })
  .input(v.object({ filter: v.optional(GenreQueryFilterSchema) }))
  .output(GenresSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGenresManga = os
  .route({
    method: 'GET',
    path: '/genres/manga',
    tags: ['genres'],
    successDescription: 'Returns entry genres, explicit_genres, themes and demographics',
  })
  .input(v.object({ filter: v.optional(GenreQueryFilterSchema) }))
  .output(GenresSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
