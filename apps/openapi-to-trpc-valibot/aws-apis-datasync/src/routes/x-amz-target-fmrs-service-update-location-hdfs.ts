import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateLocationHdfsRequestSchema, UpdateLocationHdfsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceUpdateLocationHdfsRouter = t.router({
  postXAmzTargetFmrsServiceUpdateLocationHdfs: t.procedure
    .input(UpdateLocationHdfsRequestSchema)
    .output(UpdateLocationHdfsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
