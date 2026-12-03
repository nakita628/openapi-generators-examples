import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EventSchema, EventSimpleSchema } from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEventsYear: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ year: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(EventSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsYearKeys: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ year: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String).annotate({ description: 'Array of Event Keys' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsYearSimple: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ year: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(EventSimpleSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
