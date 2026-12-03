import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AccountIdSchema, DescribeBudgetActionsForAccountResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionsForAccountRouter = t.router({
  postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionsForAccount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
          AccountId: AccountIdSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeBudgetActionsForAccountResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
