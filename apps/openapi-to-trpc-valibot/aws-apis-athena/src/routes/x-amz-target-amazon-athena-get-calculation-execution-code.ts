import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetCalculationExecutionCodeRequestSchema,
  GetCalculationExecutionCodeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaGetCalculationExecutionCodeRouter = t.router({
  postXAmzTargetAmazonAthenaGetCalculationExecutionCode: t.procedure
    .input(GetCalculationExecutionCodeRequestSchema)
    .output(GetCalculationExecutionCodeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
