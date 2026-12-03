import { initTRPC, TRPCError } from '@trpc/server'
import { CreateDirectoryRequestSchema, CreateDirectoryResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416CreateDirectoryRouter = t.router({
  postXAmzTargetDirectoryService20150416CreateDirectory: t.procedure
    .input(CreateDirectoryRequestSchema)
    .output(CreateDirectoryResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
