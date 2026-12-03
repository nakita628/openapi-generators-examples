import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EventSchema } from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEventsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(EventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        amount: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'The amount of the event. A positive amount is a credit, and a negative amount is a debit.',
            ),
            v.metadata({ examples: [11.5] }),
          ),
        ),
        behaviour: v.pipe(
          v.picklist(['one', 'forward', 'all']),
          v.description(
            'Whether the update applies only to this event, to all events within the series from this event or to all events within the series.',
          ),
          v.metadata({ examples: ['all'] }),
        ),
        note: v.optional(
          v.pipe(
            v.string(),
            v.description('A note for the event.'),
            v.metadata({ examples: ['Need more beer.'] }),
          ),
        ),
        repeat_interval: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The repeat interval of the event.'),
            v.metadata({ examples: [1] }),
          ),
        ),
        repeat_type: v.optional(
          v.pipe(
            v.picklist([
              'once',
              'daily',
              'weekly',
              'fortnightly',
              'monthly',
              'yearly',
              'each weekday',
            ]),
            v.description('The repeat type of the event.'),
            v.metadata({ examples: ['weekly'] }),
          ),
        ),
      }),
    )
    .output(EventSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventsId: t.procedure
    .input(v.object({ id: v.string(), behaviour: v.picklist(['one', 'forward', 'all']) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
