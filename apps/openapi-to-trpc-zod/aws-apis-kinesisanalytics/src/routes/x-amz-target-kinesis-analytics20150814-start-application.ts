import { initTRPC, TRPCError } from '@trpc/server'
import { StartApplicationRequestSchema, StartApplicationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20150814StartApplicationRouter = t.router({
  postXAmzTargetKinesisAnalytics20150814StartApplication: t.procedure
    .input(StartApplicationRequestSchema)
    .output(StartApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
