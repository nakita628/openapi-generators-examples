import { initTRPC, TRPCError } from '@trpc/server'
import { TerminateJobFlowsInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceTerminateJobFlowsRouter = t.router({
  postXAmzTargetElasticMapReduceTerminateJobFlows: t.procedure
    .input(TerminateJobFlowsInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
