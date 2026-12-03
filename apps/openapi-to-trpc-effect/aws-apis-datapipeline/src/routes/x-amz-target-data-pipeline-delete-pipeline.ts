import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeletePipelineInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDataPipelineDeletePipelineRouter = t.router({
  postXAmzTargetDataPipelineDeletePipeline: t.procedure
    .input(Schema.toStandardSchemaV1(DeletePipelineInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
