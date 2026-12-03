import { initTRPC, TRPCError } from '@trpc/server'
import { GetDirectoryLimitsRequestSchema, GetDirectoryLimitsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416GetDirectoryLimitsRouter = t.router({
  postXAmzTargetDirectoryService20150416GetDirectoryLimits: t.procedure
    .input(GetDirectoryLimitsRequestSchema)
    .output(GetDirectoryLimitsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
