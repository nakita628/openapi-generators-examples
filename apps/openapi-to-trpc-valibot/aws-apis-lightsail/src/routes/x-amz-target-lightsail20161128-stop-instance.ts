import { initTRPC, TRPCError } from '@trpc/server'
import { StopInstanceRequestSchema, StopInstanceResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128StopInstanceRouter = t.router({
  postXAmzTargetLightsail20161128StopInstance: t.procedure
    .input(StopInstanceRequestSchema)
    .output(StopInstanceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
