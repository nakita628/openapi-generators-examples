import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        AccountId: AccountIdSchema,
        BudgetName: BudgetNameSchema,
        ActionId: z.intersection(
          ActionIdSchema,
          z
            .any()
            .meta({
              description:
                ' A system-generated universally unique identifier (UUID) for the action. ',
            }),
        ),
        TimePeriod: TimePeriodSchema.exactOptional(),
      }),
    )
    .output(DescribeBudgetActionHistoriesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
