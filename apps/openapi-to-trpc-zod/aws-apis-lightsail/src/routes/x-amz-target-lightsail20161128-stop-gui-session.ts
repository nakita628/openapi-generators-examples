import { initTRPC, TRPCError } from '@trpc/server'
import { StopGUISessionRequestSchema, StopGUISessionResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128StopGUISessionRouter = t.router({
  postXAmzTargetLightsail20161128StopGUISession: t.procedure
    .input(StopGUISessionRequestSchema)
    .output(StopGUISessionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
