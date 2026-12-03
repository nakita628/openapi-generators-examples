import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateFileCacheRequestSchema, CreateFileCacheResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301CreateFileCacheRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301CreateFileCache: t.procedure
    .input(Schema.toStandardSchemaV1(CreateFileCacheRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateFileCacheResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
