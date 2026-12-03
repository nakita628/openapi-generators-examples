import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartCalculationExecutionRequestSchema,
  StartCalculationExecutionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaStartCalculationExecutionRouter = t.router({
  postXAmzTargetAmazonAthenaStartCalculationExecution: t.procedure
    .input(StartCalculationExecutionRequestSchema)
    .output(StartCalculationExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
