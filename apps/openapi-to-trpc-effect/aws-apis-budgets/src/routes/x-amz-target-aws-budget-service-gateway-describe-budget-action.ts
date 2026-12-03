import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeBudgetActionRequestSchema,
  DescribeBudgetActionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionRouter = t.router({
  postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetAction: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeBudgetActionRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeBudgetActionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
