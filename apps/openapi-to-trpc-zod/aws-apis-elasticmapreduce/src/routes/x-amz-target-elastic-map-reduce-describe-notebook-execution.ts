import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeNotebookExecutionInputSchema,
  DescribeNotebookExecutionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceDescribeNotebookExecutionRouter = t.router({
  postXAmzTargetElasticMapReduceDescribeNotebookExecution: t.procedure
    .input(DescribeNotebookExecutionInputSchema)
    .output(DescribeNotebookExecutionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
