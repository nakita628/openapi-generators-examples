import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AccountIdSchema,
  ActionIdSchema,
  BudgetNameSchema,
  DescribeBudgetActionHistoriesResponseSchema,
  TimePeriodSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionHistoriesRouter = t.router({
  postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionHistories: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        AccountId: AccountIdSchema,
        BudgetName: BudgetNameSchema,
        ActionId: v.intersect([
          ActionIdSchema,
          v.pipe(
            v.any(),
            v.description(
              ' A system-generated universally unique identifier (UUID) for the action. ',
            ),
          ),
        ]),
        TimePeriod: v.optional(TimePeriodSchema),
      }),
    )
    .output(DescribeBudgetActionHistoriesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
