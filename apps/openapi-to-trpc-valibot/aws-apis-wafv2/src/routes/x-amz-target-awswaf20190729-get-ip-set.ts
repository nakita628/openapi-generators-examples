import { initTRPC, TRPCError } from '@trpc/server'
import { GetIPSetRequestSchema, GetIPSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729GetIPSetRouter = t.router({
  postXAmzTargetAWSWAF20190729GetIPSet: t.procedure
    .input(GetIPSetRequestSchema)
    .output(GetIPSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
