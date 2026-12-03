import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateBudgetRequestSchema, UpdateBudgetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSBudgetServiceGatewayUpdateBudgetRouter = t.router({
  postXAmzTargetAWSBudgetServiceGatewayUpdateBudget: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateBudgetRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateBudgetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
