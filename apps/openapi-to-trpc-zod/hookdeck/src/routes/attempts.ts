import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EventAttemptPaginatedResultSchema, EventAttemptSchema } from '../components'

const t = initTRPC.create()

export const attemptsRouter = t.router({
  getAttempts: t.procedure
    .input(
      z.object({
        event_id: z
          .union([
            z.string().max(255).meta({ description: 'Event ID' }),
            z.array(z.string().max(255).meta({ description: 'Event ID' })),
          ])
          .meta({ description: 'Event the attempt is associated with' })
          .exactOptional(),
        order_by: z
          .union([z.literal('created_at'), z.array(z.literal('created_at')).length(2)])
          .meta({ description: 'Sort key(s)' })
          .exactOptional(),
        dir: z
          .union([z.enum(['asc', 'desc']), z.array(z.enum(['asc', 'desc'])).length(2)])
          .meta({ description: 'Sort direction(s)' })
          .exactOptional(),
        limit: z.int().min(0).max(255).meta({ description: 'Result set size' }).exactOptional(),
        next: z
          .string()
          .max(255)
          .meta({ description: 'The ID to provide in the query to get the next set of results' })
          .exactOptional(),
        prev: z
          .string()
          .max(255)
          .meta({
            description: 'The ID to provide in the query to get the previous set of results',
          })
          .exactOptional(),
      }),
    )
    .output(EventAttemptPaginatedResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAttemptsId: t.procedure
    .input(z.object({ id: z.string().meta({ description: 'Attempt ID' }) }))
    .output(EventAttemptSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
