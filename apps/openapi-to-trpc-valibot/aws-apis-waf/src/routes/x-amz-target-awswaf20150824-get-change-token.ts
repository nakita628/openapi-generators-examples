import { initTRPC, TRPCError } from '@trpc/server'
import { GetChangeTokenRequestSchema, GetChangeTokenResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824GetChangeTokenRouter = t.router({
  postXAmzTargetAWSWAF20150824GetChangeToken: t.procedure
    .input(GetChangeTokenRequestSchema)
    .output(GetChangeTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
