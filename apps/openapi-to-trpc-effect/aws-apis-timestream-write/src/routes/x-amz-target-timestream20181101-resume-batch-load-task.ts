import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ResumeBatchLoadTaskRequestSchema, ResumeBatchLoadTaskResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTimestream20181101ResumeBatchLoadTaskRouter = t.router({
  postXAmzTargetTimestream20181101ResumeBatchLoadTask: t.procedure
    .input(Schema.toStandardSchemaV1(ResumeBatchLoadTaskRequestSchema))
    .output(Schema.toStandardSchemaV1(ResumeBatchLoadTaskResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
