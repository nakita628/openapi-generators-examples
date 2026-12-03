import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { EventSchema } from '../components'

const t = initTRPC.create()

export const scenariosRouter = t.router({
  getScenariosIdEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          start_date: Schema.String,
          end_date: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(EventSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScenariosIdEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          amount: Schema.Number.annotate({
            description:
              'The amount of the event. A positive amount is a credit, and a negative amount is a debit.',
            jsonSchemaExamples: [11.5],
          }),
          category_id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The unique identifier of the category for the event.',
            jsonSchemaExamples: [42],
          }),
          date: Schema.String.annotate({
            description: 'The starting date of the event.',
            jsonSchemaExamples: ['2020-10-27'],
          }),
          note: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A note for the event.',
              jsonSchemaExamples: ['New beers for sampling over the weekends.'],
            }),
          ),
          repeat_interval: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({
              description: 'The repeat interval of the event.',
              jsonSchemaExamples: [1],
            }),
          repeat_type: Schema.Literals([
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
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
