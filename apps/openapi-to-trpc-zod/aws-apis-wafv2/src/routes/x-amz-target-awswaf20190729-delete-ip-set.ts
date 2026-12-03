import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteIPSetRequestSchema, DeleteIPSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729DeleteIPSetRouter = t.router({
  postXAmzTargetAWSWAF20190729DeleteIPSet: t.procedure
    .input(DeleteIPSetRequestSchema)
    .output(DeleteIPSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
