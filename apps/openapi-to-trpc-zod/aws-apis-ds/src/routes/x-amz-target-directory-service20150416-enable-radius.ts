import { initTRPC, TRPCError } from '@trpc/server'
import { EnableRadiusRequestSchema, EnableRadiusResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416EnableRadiusRouter = t.router({
  postXAmzTargetDirectoryService20150416EnableRadius: t.procedure
    .input(EnableRadiusRequestSchema)
    .output(EnableRadiusResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
