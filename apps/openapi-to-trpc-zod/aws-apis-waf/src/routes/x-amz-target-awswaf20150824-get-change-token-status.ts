import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetChangeTokenStatusRequestSchema,
  GetChangeTokenStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824GetChangeTokenStatusRouter = t.router({
  postXAmzTargetAWSWAF20150824GetChangeTokenStatus: t.procedure
    .input(GetChangeTokenStatusRequestSchema)
    .output(GetChangeTokenStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
