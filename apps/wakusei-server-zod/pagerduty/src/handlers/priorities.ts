import { os } from '@orpc/server'
import * as z from 'zod'
import { PaginationSchema, PrioritySchema } from '../components'

export const getPriorities = os
  .route({
    method: 'GET',
    path: '/priorities',
    tags: ['Priorities'],
    summary: 'List priorities',
    description:
      'List existing priorities, in order (most to least severe).\n\nA priority is a label representing the importance and impact of an incident.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#priorities)\n\nScoped OAuth requires: `priorities.read`\n',
    successDescription: 'A paginated array of priorities.',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      total: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(z.intersection(PaginationSchema, z.object({ priorities: z.array(PrioritySchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
