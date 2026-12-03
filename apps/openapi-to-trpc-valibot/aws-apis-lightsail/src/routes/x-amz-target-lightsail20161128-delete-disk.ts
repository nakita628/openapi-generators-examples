import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteDiskRequestSchema, DeleteDiskResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128DeleteDiskRouter = t.router({
  postXAmzTargetLightsail20161128DeleteDisk: t.procedure
    .input(DeleteDiskRequestSchema)
    .output(DeleteDiskResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
