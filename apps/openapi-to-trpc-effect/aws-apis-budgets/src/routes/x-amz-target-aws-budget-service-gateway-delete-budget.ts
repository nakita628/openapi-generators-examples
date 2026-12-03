import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteBudgetRequestSchema, DeleteBudgetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSBudgetServiceGatewayDeleteBudgetRouter = t.router({
  postXAmzTargetAWSBudgetServiceGatewayDeleteBudget: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteBudgetRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteBudgetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
