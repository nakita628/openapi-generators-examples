import { os } from '@orpc/server'
import * as z from 'zod'
import { PositionSchema } from '../components'

export const getCreatorRoles = os
  .route({
    method: 'GET',
    path: '/creator-roles',
    tags: ['creator-roles'],
    summary: 'Get a list of creator positions (jobs).',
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
      results: z.array(PositionSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
