import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateLocationNfsRequestSchema, UpdateLocationNfsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceUpdateLocationNfsRouter = t.router({
  postXAmzTargetFmrsServiceUpdateLocationNfs: t.procedure
    .input(UpdateLocationNfsRequestSchema)
    .output(UpdateLocationNfsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
