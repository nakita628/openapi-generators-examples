import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateLocationObjectStorageRequestSchema,
  CreateLocationObjectStorageResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceCreateLocationObjectStorageRouter = t.router({
  postXAmzTargetFmrsServiceCreateLocationObjectStorage: t.procedure
    .input(Schema.toStandardSchemaV1(CreateLocationObjectStorageRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateLocationObjectStorageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
