import { initTRPC, TRPCError } from '@trpc/server'
import { StopApplicationRequestSchema, StopApplicationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20180523StopApplicationRouter = t.router({
  postXAmzTargetKinesisAnalytics20180523StopApplication: t.procedure
    .input(StopApplicationRequestSchema)
    .output(StopApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
