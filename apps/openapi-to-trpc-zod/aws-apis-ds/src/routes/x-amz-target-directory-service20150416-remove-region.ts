import { initTRPC, TRPCError } from '@trpc/server'
import { RemoveRegionRequestSchema, RemoveRegionResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416RemoveRegionRouter = t.router({
  postXAmzTargetDirectoryService20150416RemoveRegion: t.procedure
    .input(RemoveRegionRequestSchema)
    .output(RemoveRegionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
