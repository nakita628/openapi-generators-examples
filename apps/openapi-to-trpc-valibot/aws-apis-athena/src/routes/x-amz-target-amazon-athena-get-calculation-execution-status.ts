import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetCalculationExecutionStatusRequestSchema,
  GetCalculationExecutionStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaGetCalculationExecutionStatusRouter = t.router({
  postXAmzTargetAmazonAthenaGetCalculationExecutionStatus: t.procedure
    .input(GetCalculationExecutionStatusRequestSchema)
    .output(GetCalculationExecutionStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
