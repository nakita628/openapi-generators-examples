import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PayrollCalendarSchema, PayrollCalendarsSchema } from '../components'

const t = initTRPC.create()

export const PayrollCalendarsRouter = t.router({
  getPayrollCalendars: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          where: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PayrollCalendarsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPayrollCalendars: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(PayrollCalendarSchema)))
    .output(Schema.toStandardSchemaV1(PayrollCalendarsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPayrollCalendarsPayrollCalendarID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PayrollCalendarID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PayrollCalendarsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
