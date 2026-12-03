import { initTRPC, TRPCError } from '@trpc/server'
import { GetChangeTokenRequestSchema, GetChangeTokenResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128GetChangeTokenRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128GetChangeToken: t.procedure
    .input(GetChangeTokenRequestSchema)
    .output(GetChangeTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
