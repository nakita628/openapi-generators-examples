import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TerminateJobFlowsInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceTerminateJobFlowsRouter = t.router({
  postXAmzTargetElasticMapReduceTerminateJobFlows: t.procedure
    .input(Schema.toStandardSchemaV1(TerminateJobFlowsInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
