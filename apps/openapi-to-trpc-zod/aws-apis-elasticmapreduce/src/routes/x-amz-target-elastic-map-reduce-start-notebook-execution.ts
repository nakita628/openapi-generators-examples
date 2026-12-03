import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartNotebookExecutionInputSchema,
  StartNotebookExecutionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceStartNotebookExecutionRouter = t.router({
  postXAmzTargetElasticMapReduceStartNotebookExecution: t.procedure
    .input(StartNotebookExecutionInputSchema)
    .output(StartNotebookExecutionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
