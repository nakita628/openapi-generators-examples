import { os } from '@orpc/server'
import * as z from 'zod'
import { GenreSchema, GenreSingleSchema } from '../components'

export const getGenres = os
  .route({
    method: 'GET',
    path: '/genres',
    tags: ['genres'],
    summary: 'Get a list of video game genres.',
  })
  .input(
    z.object({
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      count: z.int(),
      next: z.url().nullable().exactOptional(),
      previous: z.url().nullable().exactOptional(),
      results: z.array(GenreSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGenresId = os
  .route({
    method: 'GET',
    path: '/genres/{id}',
    tags: ['genres'],
    summary: 'Get details of the genre.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(GenreSingleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
