import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateLocationObjectStorageRequestSchema,
  CreateLocationObjectStorageResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceCreateLocationObjectStorageRouter = t.router({
  postXAmzTargetFmrsServiceCreateLocationObjectStorage: t.procedure
    .input(CreateLocationObjectStorageRequestSchema)
    .output(CreateLocationObjectStorageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
