import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      event_id: v.optional(
        v.pipe(
          v.union([
            v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Event ID')),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Event ID'))),
            ),
          ]),
          v.description('Event the attempt is associated with'),
        ),
      ),
      order_by: v.optional(
        v.pipe(
          v.union([
            v.literal('created_at'),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.literal('created_at')),
              v.length(2),
            ),
          ]),
          v.description('Sort key(s)'),
        ),
      ),
      dir: v.optional(
        v.pipe(
          v.union([
            v.picklist(['asc', 'desc']),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['asc', 'desc'])),
              v.length(2),
            ),
          ]),
          v.description('Sort direction(s)'),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 255 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(255),
          ),
          v.description('Result set size'),
        ),
      ),
      next: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('The ID to provide in the query to get the next set of results'),
        ),
      ),
      prev: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('The ID to provide in the query to get the previous set of results'),
        ),
      ),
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
  .input(v.object({ id: v.pipe(v.string(), v.description('Attempt ID')) }))
  .output(EventAttemptSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
