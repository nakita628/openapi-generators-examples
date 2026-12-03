import { initTRPC, TRPCError } from '@trpc/server'
import { StopRunRequestSchema, StopRunResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623StopRunRouter = t.router({
  postXAmzTargetDeviceFarm20150623StopRun: t.procedure
    .input(StopRunRequestSchema)
    .output(StopRunResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
