import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetParallelDataRequestSchema, GetParallelDataResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShineFrontendService20170701GetParallelDataRouter = t.router({
  postXAmzTargetAWSShineFrontendService20170701GetParallelData: t.procedure
    .input(Schema.toStandardSchemaV1(GetParallelDataRequestSchema))
    .output(Schema.toStandardSchemaV1(GetParallelDataResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
