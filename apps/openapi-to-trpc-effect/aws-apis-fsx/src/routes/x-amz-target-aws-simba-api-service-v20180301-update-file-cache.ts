import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateFileCacheRequestSchema, UpdateFileCacheResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301UpdateFileCacheRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301UpdateFileCache: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateFileCacheRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateFileCacheResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
