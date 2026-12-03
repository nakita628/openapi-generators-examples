import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeletePipelineInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709DeletePipelineRouter = t.router({
  postXAmzTargetCodePipeline20150709DeletePipeline: t.procedure
    .input(Schema.toStandardSchemaV1(DeletePipelineInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
