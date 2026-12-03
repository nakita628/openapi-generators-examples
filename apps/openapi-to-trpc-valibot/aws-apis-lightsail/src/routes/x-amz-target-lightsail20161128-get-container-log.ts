import { initTRPC, TRPCError } from '@trpc/server'
import { GetContainerLogRequestSchema, GetContainerLogResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetContainerLogRouter = t.router({
  postXAmzTargetLightsail20161128GetContainerLog: t.procedure
    .input(GetContainerLogRequestSchema)
    .output(GetContainerLogResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
