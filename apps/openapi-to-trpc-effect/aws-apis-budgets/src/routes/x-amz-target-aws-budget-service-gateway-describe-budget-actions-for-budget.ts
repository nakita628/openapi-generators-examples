import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AccountIdSchema,
  BudgetNameSchema,
  DescribeBudgetActionsForBudgetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionsForBudgetRouter = t.router({
  postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionsForBudget: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
          AccountId: AccountIdSchema,
          BudgetName: BudgetNameSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeBudgetActionsForBudgetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
