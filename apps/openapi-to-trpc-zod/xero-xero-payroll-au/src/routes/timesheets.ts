import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TimesheetObjectSchema, TimesheetSchema, TimesheetsSchema } from '../components'

const t = initTRPC.create()

export const TimesheetsRouter = t.router({
  getTimesheets: t.procedure
    .input(
      z.object({
        where: z.string().exactOptional(),
        order: z.string().exactOptional(),
        page: z.int().exactOptional(),
      }),
    )
    .output(TimesheetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTimesheets: t.procedure
    .input(z.array(TimesheetSchema))
    .output(TimesheetsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimesheetsTimesheetID: t.procedure
    .input(
      z.object({
        TimesheetID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      }),
    )
    .output(TimesheetObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTimesheetsTimesheetID: t.procedure
    .input(
      z.object({
        TimesheetID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        body: z.array(TimesheetSchema),
      }),
    )
    .output(TimesheetsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
