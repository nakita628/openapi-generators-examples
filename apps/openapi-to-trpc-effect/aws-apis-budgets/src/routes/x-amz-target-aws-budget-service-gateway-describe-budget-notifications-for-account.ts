import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AccountIdSchema, DescribeBudgetNotificationsForAccountResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSBudgetServiceGatewayDescribeBudgetNotificationsForAccountRouter =
  t.router({
    postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetNotificationsForAccount: t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            MaxResults: Schema.optionalKey(Schema.String),
            NextToken: Schema.optionalKey(Schema.String),
            AccountId: AccountIdSchema,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(DescribeBudgetNotificationsForAccountResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
