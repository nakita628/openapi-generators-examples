import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EventSchema } from '../components'

const t = initTRPC.create()

export const scenariosRouter = t.router({
  getScenariosIdEvents: t.procedure
    .input(z.object({ id: z.int(), start_date: z.string(), end_date: z.string() }))
    .output(z.array(EventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScenariosIdEvents: t.procedure
    .input(
      z.object({
        id: z.int(),
        amount: z
          .number()
          .meta({
            description:
              'The amount of the event. A positive amount is a credit, and a negative amount is a debit.',
            examples: [11.5],
          }),
        category_id: z
          .int()
          .meta({
            description: 'The unique identifier of the category for the event.',
            examples: [42],
          }),
        date: z
          .string()
          .meta({ description: 'The starting date of the event.', examples: ['2020-10-27'] }),
        note: z
          .string()
          .meta({
            description: 'A note for the event.',
            examples: ['New beers for sampling over the weekends.'],
          })
          .exactOptional(),
        repeat_interval: z
          .int()
          .default(1)
          .meta({ description: 'The repeat interval of the event.', examples: [1] })
          .exactOptional(),
        repeat_type: z
          .enum(['once', 'daily', 'weekly', 'fortnightly', 'monthly', 'yearly', 'each weekday'])
          .meta({ description: 'The repeat type of the event.', examples: ['weekly'] }),
      }),
    )
    .output(EventSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
