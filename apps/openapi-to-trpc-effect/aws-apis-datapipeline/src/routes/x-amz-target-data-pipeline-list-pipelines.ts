import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListPipelinesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDataPipelineListPipelinesRouter = t.router({
  postXAmzTargetDataPipelineListPipelines: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ marker: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(ListPipelinesOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
