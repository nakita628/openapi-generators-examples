import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AccountMovementsResponseSchema } from '../components'

const t = initTRPC.create()

export const accountMovementsRouter = t.router({
  getAccountMovements: t.procedure
    .input(
      z.object({
        accountingBasis: z.enum(['ACCRUAL', 'CASH']),
        startDate: z.iso.date(),
        endDate: z.iso.date(),
        comparisonPeriodCount: z.int32().min(1).max(100).exactOptional(),
        comparisonPeriodSize: z.enum(['DAY', 'WEEK', 'MONTH', 'QUARTER', 'YEAR']).exactOptional(),
        accountIds: z.array(z.uuid()).max(50).exactOptional(),
        class: z
          .array(z.enum(['ASSET', 'LIABILITY', 'EQUITY', 'REVENUE', 'EXPENSE']))
          .exactOptional(),
        type: z.array(z.string()).exactOptional(),
        systemAccountCodes: z.array(z.string()).exactOptional(),
        trackingItemIds: z.array(z.uuid()).exactOptional(),
        unassignedToTrackingCategoryIds: z.array(z.uuid()).exactOptional(),
      }),
    )
    .output(AccountMovementsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
