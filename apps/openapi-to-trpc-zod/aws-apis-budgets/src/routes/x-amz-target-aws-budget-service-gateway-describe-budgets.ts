import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AccountIdSchema, DescribeBudgetsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSBudgetServiceGatewayDescribeBudgetsRouter = t.router({
  postXAmzTargetAWSBudgetServiceGatewayDescribeBudgets: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        AccountId: z.intersection(
          AccountIdSchema,
          z
            .any()
            .meta({
              description:
                'The <code>accountId</code> that is associated with the budgets that you want descriptions of.',
            }),
        ),
      }),
    )
    .output(DescribeBudgetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
