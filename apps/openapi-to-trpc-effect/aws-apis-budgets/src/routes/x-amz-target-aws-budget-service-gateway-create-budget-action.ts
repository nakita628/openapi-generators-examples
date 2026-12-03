import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateBudgetActionRequestSchema, CreateBudgetActionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSBudgetServiceGatewayCreateBudgetActionRouter = t.router({
  postXAmzTargetAWSBudgetServiceGatewayCreateBudgetAction: t.procedure
    .input(Schema.toStandardSchemaV1(CreateBudgetActionRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateBudgetActionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
