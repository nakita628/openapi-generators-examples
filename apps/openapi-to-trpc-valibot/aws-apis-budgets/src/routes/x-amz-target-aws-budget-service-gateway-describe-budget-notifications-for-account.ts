import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AccountIdSchema, DescribeBudgetNotificationsForAccountResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSBudgetServiceGatewayDescribeBudgetNotificationsForAccountRouter =
  t.router({
    postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetNotificationsForAccount: t.procedure
      .input(
        v.object({
          MaxResults: v.optional(v.string()),
          NextToken: v.optional(v.string()),
          AccountId: AccountIdSchema,
        }),
      )
      .output(DescribeBudgetNotificationsForAccountResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
