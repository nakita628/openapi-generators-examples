import { os } from '@orpc/server'
import * as z from 'zod'
import { PriorityEntitySchema } from '../components'

export const getPriorities = os
  .route({
    method: 'GET',
    path: '/priorities',
    tags: ['priorities'],
    summary: 'List Priorities',
    description: 'List Priorities',
    successDescription: 'A list of Priorities objects.',
  })
  .input(
    z.object({
      cursor: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      path: z.string(),
    }),
  )
  .output(z.array(PriorityEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
