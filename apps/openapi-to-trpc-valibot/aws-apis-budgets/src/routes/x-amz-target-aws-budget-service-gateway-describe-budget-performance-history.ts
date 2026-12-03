import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        AccountId: AccountIdSchema,
        BudgetName: BudgetNameSchema,
        TimePeriod: v.optional(
          v.intersect([
            TimePeriodSchema,
            v.pipe(
              v.any(),
              v.description(
                'Retrieves how often the budget went into an <code>ALARM</code> state for the specified time period.',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(DescribeBudgetPerformanceHistoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
