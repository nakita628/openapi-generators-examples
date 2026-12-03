import { initTRPC, TRPCError } from '@trpc/server'
import { ShareDirectoryRequestSchema, ShareDirectoryResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416ShareDirectoryRouter = t.router({
  postXAmzTargetDirectoryService20150416ShareDirectory: t.procedure
    .input(ShareDirectoryRequestSchema)
    .output(ShareDirectoryResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
