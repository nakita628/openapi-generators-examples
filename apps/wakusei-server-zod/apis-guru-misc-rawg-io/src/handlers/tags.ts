import { os } from '@orpc/server'
import * as z from 'zod'
import { TagSchema, TagSingleSchema } from '../components'

export const getTags = os
  .route({ method: 'GET', path: '/tags', tags: ['tags'], summary: 'Get a list of tags.' })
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
      results: z.array(TagSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTagsId = os
  .route({ method: 'GET', path: '/tags/{id}', tags: ['tags'], summary: 'Get details of the tag.' })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(TagSingleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
