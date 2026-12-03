import { initTRPC, TRPCError } from '@trpc/server'
import { StartGUISessionRequestSchema, StartGUISessionResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128StartGUISessionRouter = t.router({
  postXAmzTargetLightsail20161128StartGUISession: t.procedure
    .input(StartGUISessionRequestSchema)
    .output(StartGUISessionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
