import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PayRunCalendarObjectSchema,
  PayRunCalendarSchema,
  PayRunCalendarsSchema,
} from '../components'

const t = initTRPC.create()

export const PayRunCalendarsRouter = t.router({
  getPayRunCalendars: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ page: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PayRunCalendarsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPayRunCalendars: t.procedure
    .input(Schema.toStandardSchemaV1(PayRunCalendarSchema))
    .output(Schema.toStandardSchemaV1(PayRunCalendarObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPayRunCalendarsPayrollCalendarID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ PayrollCalendarID: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PayRunCalendarObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
