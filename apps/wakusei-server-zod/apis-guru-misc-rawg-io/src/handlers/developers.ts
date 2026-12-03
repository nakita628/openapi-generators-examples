import { os } from '@orpc/server'
import * as z from 'zod'
import { DeveloperSchema, DeveloperSingleSchema } from '../components'

export const getDevelopers = os
  .route({
    method: 'GET',
    path: '/developers',
    tags: ['developers'],
    summary: 'Get a list of game developers.',
  })
  .input(
    z.object({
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
      results: z.array(DeveloperSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevelopersId = os
  .route({
    method: 'GET',
    path: '/developers/{id}',
    tags: ['developers'],
    summary: 'Get details of the developer.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(DeveloperSingleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
