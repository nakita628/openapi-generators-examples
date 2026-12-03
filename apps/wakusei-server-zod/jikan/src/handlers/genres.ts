import { os } from '@orpc/server'
import * as z from 'zod'
import { GenreQueryFilterSchema, GenresSchema } from '../components'

export const getGenresAnime = os
  .route({
    method: 'GET',
    path: '/genres/anime',
    tags: ['genres'],
    successDescription: 'Returns entry genres, explicit_genres, themes and demographics',
  })
  .input(z.object({ filter: GenreQueryFilterSchema.exactOptional() }))
  .output(GenresSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGenresManga = os
  .route({
    method: 'GET',
    path: '/genres/manga',
    tags: ['genres'],
    successDescription: 'Returns entry genres, explicit_genres, themes and demographics',
  })
  .input(z.object({ filter: GenreQueryFilterSchema.exactOptional() }))
  .output(GenresSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
