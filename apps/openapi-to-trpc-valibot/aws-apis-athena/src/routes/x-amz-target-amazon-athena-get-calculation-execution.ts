import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetCalculationExecutionRequestSchema,
  GetCalculationExecutionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaGetCalculationExecutionRouter = t.router({
  postXAmzTargetAmazonAthenaGetCalculationExecution: t.procedure
    .input(GetCalculationExecutionRequestSchema)
    .output(GetCalculationExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
