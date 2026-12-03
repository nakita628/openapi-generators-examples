import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AccountIdSchema, DescribeBudgetNotificationsForAccountResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSBudgetServiceGatewayDescribeBudgetNotificationsForAccountRouter =
  t.router({
    postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetNotificationsForAccount: t.procedure
      .input(
        z.object({
          MaxResults: z.string().exactOptional(),
          NextToken: z.string().exactOptional(),
          AccountId: AccountIdSchema,
        }),
      )
      .output(DescribeBudgetNotificationsForAccountResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
