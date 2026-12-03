import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EventSchema } from '../components'

const t = initTRPC.create()

export const scenariosRouter = t.router({
  getScenariosIdEvents: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        start_date: v.string(),
        end_date: v.string(),
      }),
    )
    .output(v.array(EventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScenariosIdEvents: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        amount: v.pipe(
          v.number(),
          v.description(
            'The amount of the event. A positive amount is a credit, and a negative amount is a debit.',
          ),
          v.metadata({ examples: [11.5] }),
        ),
        category_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The unique identifier of the category for the event.'),
          v.metadata({ examples: [42] }),
        ),
        date: v.pipe(
          v.string(),
          v.description('The starting date of the event.'),
          v.metadata({ examples: ['2020-10-27'] }),
        ),
        note: v.optional(
          v.pipe(
            v.string(),
            v.description('A note for the event.'),
            v.metadata({ examples: ['New beers for sampling over the weekends.'] }),
          ),
        ),
        repeat_interval: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 1),
          v.description('The repeat interval of the event.'),
          v.metadata({ examples: [1] }),
        ),
        repeat_type: v.pipe(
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
      }),
    )
    .output(EventSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
