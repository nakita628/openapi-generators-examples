import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateLocationSmbRequestSchema, UpdateLocationSmbResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceUpdateLocationSmbRouter = t.router({
  postXAmzTargetFmrsServiceUpdateLocationSmb: t.procedure
    .input(UpdateLocationSmbRequestSchema)
    .output(UpdateLocationSmbResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
