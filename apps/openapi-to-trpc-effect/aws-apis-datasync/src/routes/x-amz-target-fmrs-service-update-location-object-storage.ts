import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateLocationObjectStorageRequestSchema,
  UpdateLocationObjectStorageResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceUpdateLocationObjectStorageRouter = t.router({
  postXAmzTargetFmrsServiceUpdateLocationObjectStorage: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateLocationObjectStorageRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateLocationObjectStorageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
