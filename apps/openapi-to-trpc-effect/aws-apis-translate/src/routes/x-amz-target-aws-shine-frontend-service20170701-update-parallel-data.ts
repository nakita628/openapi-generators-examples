import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateParallelDataRequestSchema, UpdateParallelDataResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShineFrontendService20170701UpdateParallelDataRouter = t.router({
  postXAmzTargetAWSShineFrontendService20170701UpdateParallelData: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateParallelDataRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateParallelDataResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
