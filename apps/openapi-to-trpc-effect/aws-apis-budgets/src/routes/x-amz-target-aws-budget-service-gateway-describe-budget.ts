import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeBudgetRequestSchema, DescribeBudgetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSBudgetServiceGatewayDescribeBudgetRouter = t.router({
  postXAmzTargetAWSBudgetServiceGatewayDescribeBudget: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeBudgetRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeBudgetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
