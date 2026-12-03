import { os } from '@orpc/server'
import * as z from 'zod'
import { PersonSchema, PersonSingleSchema } from '../components'

export const getCreators = os
  .route({
    method: 'GET',
    path: '/creators',
    tags: ['creators'],
    summary: 'Get a list of game creators.',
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
      results: z.array(PersonSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCreatorsId = os
  .route({
    method: 'GET',
    path: '/creators/{id}',
    tags: ['creators'],
    summary: 'Get details of the creator.',
  })
  .input(z.object({ id: z.string() }))
  .output(PersonSingleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
