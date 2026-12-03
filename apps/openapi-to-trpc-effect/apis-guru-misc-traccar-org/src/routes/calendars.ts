import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CalendarSchema } from '../components'

const t = initTRPC.create()

export const calendarsRouter = t.router({
  getCalendars: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          all: Schema.optionalKey(Schema.Boolean),
          userId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CalendarSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCalendars: t.procedure
    .input(Schema.toStandardSchemaV1(CalendarSchema))
    .output(Schema.toStandardSchemaV1(CalendarSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCalendarsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          attributes: Schema.optionalKey(Schema.Struct({})),
          data: Schema.optionalKey(
            Schema.String.annotate({ description: 'base64 encoded in iCalendar format' }),
          ),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CalendarSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCalendarsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
