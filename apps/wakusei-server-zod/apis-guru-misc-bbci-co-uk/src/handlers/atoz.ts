import { os } from '@orpc/server'
import * as z from 'zod'
import { IblSchema } from '../components'

export const getAtozLetterProgrammes = os
  .route({
    method: 'GET',
    path: '/atoz/{letter}/programmes',
    tags: ['A to Z'],
    summary: 'Programmes by initial title character',
    description: 'Get the Programmes whose title begins with the given initial character.',
    successDescription: 'Default response',
  })
  .input(
    z.object({
      letter: z.string().regex(/[a-z](0-9)/),
      rights: z.enum(['mobile', 'tv', 'web']).default('web'),
      page: z.coerce.bigint().pipe(z.int64()),
      per_page: z.coerce.bigint().pipe(z.int64()),
      initial_child_count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(4),
        )
        .default(4),
      sort: z.literal('title'),
      sort_direction: z.enum(['asc', 'desc']),
      availability: z.enum(['all', 'available']).default('available'),
    }),
  )
  .output(IblSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
