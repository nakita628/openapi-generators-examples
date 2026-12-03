import { os } from '@orpc/server'
import * as z from 'zod'
import { PublisherSchema, PublisherSingleSchema } from '../components'

export const getPublishers = os
  .route({
    method: 'GET',
    path: '/publishers',
    tags: ['publishers'],
    summary: 'Get a list of video game publishers.',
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
      results: z.array(PublisherSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPublishersId = os
  .route({
    method: 'GET',
    path: '/publishers/{id}',
    tags: ['publishers'],
    summary: 'Get details of the publisher.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(PublisherSingleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
