import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const getglobaltimeRouter = t.router({
  getGetglobaltime: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ license: Schema.String, locale: Schema.String })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ClockTime: Schema.optionalKey(Schema.String),
          Code: Schema.optionalKey(Schema.String),
          Credits: Schema.optionalKey(Schema.String),
          CurrentDate: Schema.optionalKey(Schema.String),
          CurrentTime: Schema.optionalKey(Schema.String),
          Day: Schema.optionalKey(Schema.String),
          Hour: Schema.optionalKey(Schema.String),
          Locale: Schema.optionalKey(Schema.String),
          Minute: Schema.optionalKey(Schema.String),
          Month: Schema.optionalKey(Schema.String),
          MonthNumber: Schema.optionalKey(Schema.String),
          Second: Schema.optionalKey(Schema.String),
          TimeStamp: Schema.optionalKey(Schema.String),
          Weekday: Schema.optionalKey(Schema.String),
          Year: Schema.optionalKey(Schema.String),
          Zone: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
