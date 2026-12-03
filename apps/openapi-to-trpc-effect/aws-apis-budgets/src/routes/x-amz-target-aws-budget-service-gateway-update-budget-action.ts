import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateBudgetActionRequestSchema, UpdateBudgetActionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSBudgetServiceGatewayUpdateBudgetActionRouter = t.router({
  postXAmzTargetAWSBudgetServiceGatewayUpdateBudgetAction: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateBudgetActionRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateBudgetActionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
