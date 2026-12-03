import { initTRPC, TRPCError } from '@trpc/server'
import { RunJobFlowInputSchema, RunJobFlowOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceRunJobFlowRouter = t.router({
  postXAmzTargetElasticMapReduceRunJobFlow: t.procedure
    .input(RunJobFlowInputSchema)
    .output(RunJobFlowOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
