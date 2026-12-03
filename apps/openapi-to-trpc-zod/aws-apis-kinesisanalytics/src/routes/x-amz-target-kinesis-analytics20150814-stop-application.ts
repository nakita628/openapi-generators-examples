import { initTRPC, TRPCError } from '@trpc/server'
import { StopApplicationRequestSchema, StopApplicationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20150814StopApplicationRouter = t.router({
  postXAmzTargetKinesisAnalytics20150814StopApplication: t.procedure
    .input(StopApplicationRequestSchema)
    .output(StopApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
