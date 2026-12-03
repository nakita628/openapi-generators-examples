import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EventSchema } from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEventsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(EventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        amount: z
          .number()
          .meta({
            description:
              'The amount of the event. A positive amount is a credit, and a negative amount is a debit.',
            examples: [11.5],
          })
          .exactOptional(),
        behaviour: z
          .enum(['one', 'forward', 'all'])
          .meta({
            description:
              'Whether the update applies only to this event, to all events within the series from this event or to all events within the series.',
            examples: ['all'],
          }),
        note: z
          .string()
          .meta({ description: 'A note for the event.', examples: ['Need more beer.'] })
          .exactOptional(),
        repeat_interval: z
          .int()
          .meta({ description: 'The repeat interval of the event.', examples: [1] })
          .exactOptional(),
        repeat_type: z
          .enum(['once', 'daily', 'weekly', 'fortnightly', 'monthly', 'yearly', 'each weekday'])
          .meta({ description: 'The repeat type of the event.', examples: ['weekly'] })
          .exactOptional(),
      }),
    )
    .output(EventSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventsId: t.procedure
    .input(z.object({ id: z.string(), behaviour: z.enum(['one', 'forward', 'all']) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
