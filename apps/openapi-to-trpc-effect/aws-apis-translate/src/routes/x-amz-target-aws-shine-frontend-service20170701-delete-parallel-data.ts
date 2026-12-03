import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteParallelDataRequestSchema, DeleteParallelDataResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShineFrontendService20170701DeleteParallelDataRouter = t.router({
  postXAmzTargetAWSShineFrontendService20170701DeleteParallelData: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteParallelDataRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteParallelDataResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
