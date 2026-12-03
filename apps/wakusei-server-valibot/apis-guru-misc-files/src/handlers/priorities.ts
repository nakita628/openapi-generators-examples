import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      cursor: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      path: v.string(),
    }),
  )
  .output(v.array(PriorityEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
