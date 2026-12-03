import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateIPSetRequestSchema, UpdateIPSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729UpdateIPSetRouter = t.router({
  postXAmzTargetAWSWAF20190729UpdateIPSet: t.procedure
    .input(UpdateIPSetRequestSchema)
    .output(UpdateIPSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
