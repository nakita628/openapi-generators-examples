import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateRadiusRequestSchema, UpdateRadiusResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416UpdateRadiusRouter = t.router({
  postXAmzTargetDirectoryService20150416UpdateRadius: t.procedure
    .input(UpdateRadiusRequestSchema)
    .output(UpdateRadiusResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
