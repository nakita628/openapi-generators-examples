import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetChangeTokenStatusRequestSchema,
  GetChangeTokenStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128GetChangeTokenStatusRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128GetChangeTokenStatus: t.procedure
    .input(GetChangeTokenStatusRequestSchema)
    .output(GetChangeTokenStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
