import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  PayRunCalendarObjectSchema,
  PayRunCalendarSchema,
  PayRunCalendarsSchema,
} from '../components'

const t = initTRPC.create()

export const PayRunCalendarsRouter = t.router({
  getPayRunCalendars: t.procedure
    .input(z.object({ page: z.int().exactOptional() }))
    .output(PayRunCalendarsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPayRunCalendars: t.procedure
    .input(PayRunCalendarSchema)
    .output(PayRunCalendarObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPayRunCalendarsPayrollCalendarID: t.procedure
    .input(z.object({ PayrollCalendarID: z.uuid() }))
    .output(PayRunCalendarObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
