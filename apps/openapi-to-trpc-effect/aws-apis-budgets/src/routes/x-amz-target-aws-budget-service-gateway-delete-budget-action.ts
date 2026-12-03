import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteBudgetActionRequestSchema, DeleteBudgetActionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSBudgetServiceGatewayDeleteBudgetActionRouter = t.router({
  postXAmzTargetAWSBudgetServiceGatewayDeleteBudgetAction: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteBudgetActionRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteBudgetActionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
