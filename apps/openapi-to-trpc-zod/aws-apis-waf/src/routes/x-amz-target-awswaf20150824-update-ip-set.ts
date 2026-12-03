import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateIPSetRequestSchema, UpdateIPSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824UpdateIPSetRouter = t.router({
  postXAmzTargetAWSWAF20150824UpdateIPSet: t.procedure
    .input(UpdateIPSetRequestSchema)
    .output(UpdateIPSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
