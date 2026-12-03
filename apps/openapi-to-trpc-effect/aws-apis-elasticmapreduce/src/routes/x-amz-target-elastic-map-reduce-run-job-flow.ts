import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RunJobFlowInputSchema, RunJobFlowOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceRunJobFlowRouter = t.router({
  postXAmzTargetElasticMapReduceRunJobFlow: t.procedure
    .input(Schema.toStandardSchemaV1(RunJobFlowInputSchema))
    .output(Schema.toStandardSchemaV1(RunJobFlowOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
