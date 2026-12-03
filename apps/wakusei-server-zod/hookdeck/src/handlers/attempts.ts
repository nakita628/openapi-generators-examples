import { os } from '@orpc/server'
import * as z from 'zod'
import { EventAttemptPaginatedResultSchema, EventAttemptSchema } from '../components'

export const getAttempts = os
  .route({
    method: 'GET',
    path: '/attempts',
    tags: ['Attempts'],
    summary: 'Get attempts',
    successDescription: 'List of attempts',
  })
  .input(
    z.object({
      event_id: z
        .union([
          z.string().max(255).meta({ description: 'Event ID' }),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(255).meta({ description: 'Event ID' })),
          ),
        ])
        .meta({ description: 'Event the attempt is associated with' })
        .exactOptional(),
      order_by: z
        .union([
          z.literal('created_at'),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('created_at')).length(2),
          ),
        ])
        .meta({ description: 'Sort key(s)' })
        .exactOptional(),
      dir: z
        .union([
          z.enum(['asc', 'desc']),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['asc', 'desc'])).length(2),
          ),
        ])
        .meta({ description: 'Sort direction(s)' })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(255),
        )
        .meta({ description: 'Result set size' })
        .exactOptional(),
      next: z
        .string()
        .max(255)
        .meta({ description: 'The ID to provide in the query to get the next set of results' })
        .exactOptional(),
      prev: z
        .string()
        .max(255)
        .meta({ description: 'The ID to provide in the query to get the previous set of results' })
        .exactOptional(),
    }),
  )
  .output(EventAttemptPaginatedResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAttemptsId = os
  .route({
    method: 'GET',
    path: '/attempts/{id}',
    tags: ['Attempts'],
    summary: 'Get a single attempt',
    successDescription: 'A single attempt',
  })
  .input(z.object({ id: z.string().meta({ description: 'Attempt ID' }) }))
  .output(EventAttemptSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
