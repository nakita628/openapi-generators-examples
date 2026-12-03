import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribePipelinesInputSchema, DescribePipelinesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDataPipelineDescribePipelinesRouter = t.router({
  postXAmzTargetDataPipelineDescribePipelines: t.procedure
    .input(Schema.toStandardSchemaV1(DescribePipelinesInputSchema))
    .output(Schema.toStandardSchemaV1(DescribePipelinesOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
