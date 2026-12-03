import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateIPSetRequestSchema, UpdateIPSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128UpdateIPSetRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128UpdateIPSet: t.procedure
    .input(UpdateIPSetRequestSchema)
    .output(UpdateIPSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
