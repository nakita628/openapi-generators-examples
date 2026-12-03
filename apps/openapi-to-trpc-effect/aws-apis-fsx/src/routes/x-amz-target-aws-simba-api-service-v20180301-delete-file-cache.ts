import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteFileCacheRequestSchema, DeleteFileCacheResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301DeleteFileCacheRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301DeleteFileCache: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteFileCacheRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteFileCacheResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
