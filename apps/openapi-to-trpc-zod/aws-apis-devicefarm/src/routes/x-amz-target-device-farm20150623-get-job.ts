import { initTRPC, TRPCError } from '@trpc/server'
import { GetJobRequestSchema, GetJobResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623GetJobRouter = t.router({
  postXAmzTargetDeviceFarm20150623GetJob: t.procedure
    .input(GetJobRequestSchema)
    .output(GetJobResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
