import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ExecuteBudgetActionRequestSchema, ExecuteBudgetActionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSBudgetServiceGatewayExecuteBudgetActionRouter = t.router({
  postXAmzTargetAWSBudgetServiceGatewayExecuteBudgetAction: t.procedure
    .input(Schema.toStandardSchemaV1(ExecuteBudgetActionRequestSchema))
    .output(Schema.toStandardSchemaV1(ExecuteBudgetActionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
