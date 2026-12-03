import { initTRPC, TRPCError } from '@trpc/server'
import { StopBgpFailoverTestRequestSchema, StopBgpFailoverTestResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceStopBgpFailoverTestRouter = t.router({
  postXAmzTargetOvertureServiceStopBgpFailoverTest: t.procedure
    .input(StopBgpFailoverTestRequestSchema)
    .output(StopBgpFailoverTestResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
