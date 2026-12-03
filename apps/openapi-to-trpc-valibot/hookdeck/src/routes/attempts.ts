import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EventAttemptPaginatedResultSchema, EventAttemptSchema } from '../components'

const t = initTRPC.create()

export const attemptsRouter = t.router({
  getAttempts: t.procedure
    .input(
      v.partial(
        v.object({
          event_id: v.pipe(
            v.union([
              v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Event ID')),
              v.array(v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Event ID'))),
            ]),
            v.description('Event the attempt is associated with'),
          ),
          order_by: v.pipe(
            v.union([
              v.literal('created_at'),
              v.pipe(v.array(v.literal('created_at')), v.length(2)),
            ]),
            v.description('Sort key(s)'),
          ),
          dir: v.pipe(
            v.union([
              v.picklist(['asc', 'desc']),
              v.pipe(v.array(v.picklist(['asc', 'desc'])), v.length(2)),
            ]),
            v.description('Sort direction(s)'),
          ),
          limit: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255)),
            v.description('Result set size'),
          ),
          next: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The ID to provide in the query to get the next set of results'),
          ),
          prev: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The ID to provide in the query to get the previous set of results'),
          ),
        }),
      ),
    )
    .output(EventAttemptPaginatedResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAttemptsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('Attempt ID')) }))
    .output(EventAttemptSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
