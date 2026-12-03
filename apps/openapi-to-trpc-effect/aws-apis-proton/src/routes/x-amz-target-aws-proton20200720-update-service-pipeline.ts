import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateServicePipelineInputSchema, UpdateServicePipelineOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720UpdateServicePipelineRouter = t.router({
  postXAmzTargetAwsProton20200720UpdateServicePipeline: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateServicePipelineInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateServicePipelineOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
