import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateBudgetRequestSchema, UpdateBudgetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSBudgetServiceGatewayUpdateBudgetRouter = t.router({
  postXAmzTargetAWSBudgetServiceGatewayUpdateBudget: t.procedure
    .input(UpdateBudgetRequestSchema)
    .output(UpdateBudgetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
