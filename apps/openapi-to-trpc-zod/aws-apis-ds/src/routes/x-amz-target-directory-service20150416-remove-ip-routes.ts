import { initTRPC, TRPCError } from '@trpc/server'
import { RemoveIpRoutesRequestSchema, RemoveIpRoutesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416RemoveIpRoutesRouter = t.router({
  postXAmzTargetDirectoryService20150416RemoveIpRoutes: t.procedure
    .input(RemoveIpRoutesRequestSchema)
    .output(RemoveIpRoutesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
