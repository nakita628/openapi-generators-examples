import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateBudgetRequestSchema, CreateBudgetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSBudgetServiceGatewayCreateBudgetRouter = t.router({
  postXAmzTargetAWSBudgetServiceGatewayCreateBudget: t.procedure
    .input(Schema.toStandardSchemaV1(CreateBudgetRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateBudgetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
