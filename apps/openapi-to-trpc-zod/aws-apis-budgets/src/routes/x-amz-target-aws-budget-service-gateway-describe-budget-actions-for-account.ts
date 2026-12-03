import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AccountIdSchema, DescribeBudgetActionsForAccountResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionsForAccountRouter = t.router({
  postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionsForAccount: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        AccountId: AccountIdSchema,
      }),
    )
    .output(DescribeBudgetActionsForAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
