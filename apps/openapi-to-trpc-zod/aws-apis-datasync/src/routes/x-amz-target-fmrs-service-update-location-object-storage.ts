import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateLocationObjectStorageRequestSchema,
  UpdateLocationObjectStorageResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceUpdateLocationObjectStorageRouter = t.router({
  postXAmzTargetFmrsServiceUpdateLocationObjectStorage: t.procedure
    .input(UpdateLocationObjectStorageRequestSchema)
    .output(UpdateLocationObjectStorageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
