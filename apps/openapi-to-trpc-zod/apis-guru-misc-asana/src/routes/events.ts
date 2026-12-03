import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EventResponseSchema } from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEvents: t.procedure
    .input(
      z.object({
        resource: z.string(),
        sync: z.string().exactOptional(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(EventResponseSchema).exactOptional(),
          has_more: z
            .boolean()
            .meta({
              description: 'Indicates whether there are more events to pull.',
              examples: [true],
            })
            .exactOptional(),
          sync: z
            .string()
            .meta({
              description: 'A sync token to be used with the next call to the /events endpoint.',
              examples: ['de4774f6915eae04714ca93bb2f5ee81'],
            })
            .exactOptional(),
        })
        .meta({
          description:
            'The full record for all events that have occurred since the sync token was created.',
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
