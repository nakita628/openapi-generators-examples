import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AccountIdSchema,
  BudgetNameSchema,
  DescribeBudgetPerformanceHistoryResponseSchema,
  TimePeriodSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSBudgetServiceGatewayDescribeBudgetPerformanceHistoryRouter = t.router({
  postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetPerformanceHistory: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        AccountId: AccountIdSchema,
        BudgetName: BudgetNameSchema,
        TimePeriod: z
          .intersection(
            TimePeriodSchema,
            z
              .any()
              .meta({
                description:
                  'Retrieves how often the budget went into an <code>ALARM</code> state for the specified time period.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeBudgetPerformanceHistoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
