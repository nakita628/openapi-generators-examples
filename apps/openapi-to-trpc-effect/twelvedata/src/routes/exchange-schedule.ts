import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetExchangeSchedule200ResponseSchema } from '../components'

const t = initTRPC.create()

export const exchangeScheduleRouter = t.router({
  getExchangeSchedule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mic_name: Schema.optionalKey(Schema.String),
          mic_code: Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String),
          date: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetExchangeSchedule200ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
