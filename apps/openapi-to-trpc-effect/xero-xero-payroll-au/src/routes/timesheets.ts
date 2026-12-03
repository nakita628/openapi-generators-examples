import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TimesheetObjectSchema, TimesheetSchema, TimesheetsSchema } from '../components'

const t = initTRPC.create()

export const TimesheetsRouter = t.router({
  getTimesheets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          where: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TimesheetsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTimesheets: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(TimesheetSchema)))
    .output(Schema.toStandardSchemaV1(TimesheetsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimesheetsTimesheetID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          TimesheetID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TimesheetObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTimesheetsTimesheetID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          TimesheetID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
          body: Schema.Array(TimesheetSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TimesheetsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
