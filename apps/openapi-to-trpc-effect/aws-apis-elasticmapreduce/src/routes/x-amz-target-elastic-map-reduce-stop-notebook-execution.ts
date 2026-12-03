import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StopNotebookExecutionInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceStopNotebookExecutionRouter = t.router({
  postXAmzTargetElasticMapReduceStopNotebookExecution: t.procedure
    .input(Schema.toStandardSchemaV1(StopNotebookExecutionInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
