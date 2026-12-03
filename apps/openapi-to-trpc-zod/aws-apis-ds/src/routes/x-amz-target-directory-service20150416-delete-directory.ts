import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteDirectoryRequestSchema, DeleteDirectoryResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416DeleteDirectoryRouter = t.router({
  postXAmzTargetDirectoryService20150416DeleteDirectory: t.procedure
    .input(DeleteDirectoryRequestSchema)
    .output(DeleteDirectoryResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
