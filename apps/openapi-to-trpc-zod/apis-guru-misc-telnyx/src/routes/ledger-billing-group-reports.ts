import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { LedgerBillingGroupReportSchema, NewLedgerBillingGroupReportSchema } from '../components'

const t = initTRPC.create()

export const ledgerBillingGroupReportsRouter = t.router({
  postLedgerBillingGroupReports: t.procedure
    .input(NewLedgerBillingGroupReportSchema)
    .output(z.object({ data: LedgerBillingGroupReportSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLedgerBillingGroupReportsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(z.object({ data: LedgerBillingGroupReportSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
