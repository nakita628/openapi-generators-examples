import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetIpoCalendar200ResponseValueInnerSchema } from '../components'

const t = initTRPC.create()

export const ipoCalendarRouter = t.router({
  getIpoCalendar: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          exchange: Schema.optionalKey(Schema.String),
          mic_code: Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String),
          start_date: Schema.optionalKey(Schema.String),
          end_date: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(Schema.String, Schema.Array(GetIpoCalendar200ResponseValueInnerSchema)),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
