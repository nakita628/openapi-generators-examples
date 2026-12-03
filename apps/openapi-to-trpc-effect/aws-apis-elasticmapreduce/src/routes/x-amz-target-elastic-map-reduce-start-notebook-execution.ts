import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartNotebookExecutionInputSchema,
  StartNotebookExecutionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceStartNotebookExecutionRouter = t.router({
  postXAmzTargetElasticMapReduceStartNotebookExecution: t.procedure
    .input(Schema.toStandardSchemaV1(StartNotebookExecutionInputSchema))
    .output(Schema.toStandardSchemaV1(StartNotebookExecutionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
