import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateDirectorySetupRequestSchema, UpdateDirectorySetupResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416UpdateDirectorySetupRouter = t.router({
  postXAmzTargetDirectoryService20150416UpdateDirectorySetup: t.procedure
    .input(UpdateDirectorySetupRequestSchema)
    .output(UpdateDirectorySetupResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
