import { initTRPC, TRPCError } from '@trpc/server'
import { GetIPSetRequestSchema, GetIPSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128GetIPSetRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128GetIPSet: t.procedure
    .input(GetIPSetRequestSchema)
    .output(GetIPSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
