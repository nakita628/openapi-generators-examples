import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateBatchLoadTaskRequestSchema, CreateBatchLoadTaskResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTimestream20181101CreateBatchLoadTaskRouter = t.router({
  postXAmzTargetTimestream20181101CreateBatchLoadTask: t.procedure
    .input(Schema.toStandardSchemaV1(CreateBatchLoadTaskRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateBatchLoadTaskResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
