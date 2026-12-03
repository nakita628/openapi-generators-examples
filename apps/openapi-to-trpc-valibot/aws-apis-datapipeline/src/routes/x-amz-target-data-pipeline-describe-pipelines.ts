import { initTRPC, TRPCError } from '@trpc/server'
import { DescribePipelinesInputSchema, DescribePipelinesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDataPipelineDescribePipelinesRouter = t.router({
  postXAmzTargetDataPipelineDescribePipelines: t.procedure
    .input(DescribePipelinesInputSchema)
    .output(DescribePipelinesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
