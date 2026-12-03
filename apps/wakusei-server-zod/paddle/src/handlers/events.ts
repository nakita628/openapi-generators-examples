import { os } from '@orpc/server'
import * as z from 'zod'
import { EventSchema, EventTypeNameSchema, PaginatedMetaSchema } from '../components'

export const getEvents = os
  .route({
    method: 'GET',
    path: '/events',
    tags: ['Events'],
    summary: 'List events',
    description:
      'Returns a paginated list of events that have occurred in the last 90 days. Use the query parameters to page through results.\n\nEvents older than 90 days aren\'t retained.\n\nThis is sometimes referred to as "the event stream."',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      after: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(200),
        )
        .default(50)
        .exactOptional(),
      order_by: z.string().default('id[DESC]').exactOptional(),
      event_type: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(EventTypeNameSchema),
          ),
        )
        .exactOptional(),
      filter: z.string().exactOptional(),
      to: z.string().exactOptional(),
      from: z.string().exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(EventSchema), meta: PaginatedMetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
