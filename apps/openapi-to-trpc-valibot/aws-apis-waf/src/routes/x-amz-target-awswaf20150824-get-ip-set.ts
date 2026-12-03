import { initTRPC, TRPCError } from '@trpc/server'
import { GetIPSetRequestSchema, GetIPSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824GetIPSetRouter = t.router({
  postXAmzTargetAWSWAF20150824GetIPSet: t.procedure
    .input(GetIPSetRequestSchema)
    .output(GetIPSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
