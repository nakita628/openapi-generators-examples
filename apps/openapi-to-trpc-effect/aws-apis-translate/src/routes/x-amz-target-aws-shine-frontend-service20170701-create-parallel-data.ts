import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateParallelDataRequestSchema, CreateParallelDataResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShineFrontendService20170701CreateParallelDataRouter = t.router({
  postXAmzTargetAWSShineFrontendService20170701CreateParallelData: t.procedure
    .input(Schema.toStandardSchemaV1(CreateParallelDataRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateParallelDataResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
