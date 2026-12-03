import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PayrollCalendarSchema, PayrollCalendarsSchema } from '../components'

const t = initTRPC.create()

export const PayrollCalendarsRouter = t.router({
  getPayrollCalendars: t.procedure
    .input(
      z.object({
        where: z.string().exactOptional(),
        order: z.string().exactOptional(),
        page: z.int().exactOptional(),
      }),
    )
    .output(PayrollCalendarsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPayrollCalendars: t.procedure
    .input(z.array(PayrollCalendarSchema))
    .output(PayrollCalendarsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPayrollCalendarsPayrollCalendarID: t.procedure
    .input(
      z.object({
        PayrollCalendarID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      }),
    )
    .output(PayrollCalendarsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
