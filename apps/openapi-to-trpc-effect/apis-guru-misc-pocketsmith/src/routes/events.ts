import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EventSchema } from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEventsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(EventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          amount: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The amount of the event. A positive amount is a credit, and a negative amount is a debit.',
              jsonSchemaExamples: [11.5],
            }),
          ),
          behaviour: Schema.Literals(['one', 'forward', 'all']).annotate({
            description:
              'Whether the update applies only to this event, to all events within the series from this event or to all events within the series.',
            jsonSchemaExamples: ['all'],
          }),
          note: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A note for the event.',
              jsonSchemaExamples: ['Need more beer.'],
            }),
          ),
          repeat_interval: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The repeat interval of the event.',
              jsonSchemaExamples: [1],
            }),
          ),
          repeat_type: Schema.optionalKey(
            Schema.Literals([
              'once',
              'daily',
              'weekly',
              'fortnightly',
              'monthly',
              'yearly',
              'each weekday',
            ]).annotate({
              description: 'The repeat type of the event.',
              jsonSchemaExamples: ['weekly'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, behaviour: Schema.Literals(['one', 'forward', 'all']) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
